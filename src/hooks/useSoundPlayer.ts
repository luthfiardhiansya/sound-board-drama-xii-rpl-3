import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import type { SoundItem } from '../types/soundboard'
import {
  getCharacterVolumeKey,
  normalizeCharacterName,
} from '../utils/characters'

export interface SoundNotification {
  id: number
  message: string
  detail?: string
}

const CHARACTER_VOLUMES_STORAGE_KEY = 'soundboard:character-volumes'
const SOUND_VOLUMES_STORAGE_KEY = 'soundboard:sound-volumes'
const SONG_LOOPS_STORAGE_KEY = 'soundboard:song-loops'
const MAX_EXTRA_GAIN = 3
const BACKSOUND_FADE_MS = 2000
const FADE_TICK_MS = 40

interface AudioGraphNodes {
  source: MediaElementAudioSourceNode
  gain: GainNode
}

interface SingleChannelRefs {
  audioRef: MutableRefObject<HTMLAudioElement | null>
  idRef: MutableRefObject<string | null>
  soundRef: MutableRefObject<SoundItem | null>
  graphRef: MutableRefObject<AudioGraphNodes | null>
  setPlayingId: (id: string | null) => void
}

function loadStoredVolumeMap(storageKey: string): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const result: Record<string, number> = {}
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        result[key] = Math.min(MAX_EXTRA_GAIN, Math.max(0, val))
      }
    }
    return result
  } catch {
    return {}
  }
}

function loadStoredSongLoops(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(SONG_LOOPS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const result: Record<string, boolean> = {}
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'boolean') {
        result[key] = val
      }
    }
    return result
  } catch {
    return {}
  }
}

export function useSoundPlayer() {
  const [primaryPlayingId, setPrimaryPlayingId] = useState<string | null>(null)
  const [sfxPlayingId, setSfxPlayingId] = useState<string | null>(null)
  const [overlayPlayingId, setOverlayPlayingId] = useState<string | null>(null)
  const [volumes, setVolumes] = useState<Record<string, number>>(() =>
    loadStoredVolumeMap(SOUND_VOLUMES_STORAGE_KEY),
  )
  const [characterVolumes, setCharacterVolumes] = useState<Record<string, number>>(
    () => loadStoredVolumeMap(CHARACTER_VOLUMES_STORAGE_KEY),
  )
  const [songLoopOverrides, setSongLoopOverrides] = useState<
    Record<string, boolean>
  >(() => loadStoredSongLoops())
  const [missingSoundIds, setMissingSoundIds] = useState<Record<string, boolean>>({})
  const [notification, setNotification] = useState<SoundNotification | null>(null)

  const audioCtxRef = useRef<AudioContext | null>(null)

  const primaryAudioRef = useRef<HTMLAudioElement | null>(null)
  const primaryIdRef = useRef<string | null>(null)
  const primarySoundRef = useRef<SoundItem | null>(null)
  const primaryGraphRef = useRef<AudioGraphNodes | null>(null)

  const sfxAudioRef = useRef<HTMLAudioElement | null>(null)
  const sfxIdRef = useRef<string | null>(null)
  const sfxSoundRef = useRef<SoundItem | null>(null)
  const sfxGraphRef = useRef<AudioGraphNodes | null>(null)

  const overlayAudioRef = useRef<HTMLAudioElement | null>(null)
  const overlayIdRef = useRef<string | null>(null)
  const overlaySoundRef = useRef<SoundItem | null>(null)
  const overlayGraphRef = useRef<AudioGraphNodes | null>(null)

  const overlayFadeIntervalRef = useRef<number | null>(null)
  const isOverlayFadingRef = useRef<boolean>(false)
  const pendingOverlayRef = useRef<{ sound: SoundItem; sceneFolder: string } | null>(
    null,
  )

  const volumesRef = useRef<Record<string, number>>(volumes)
  const characterVolumesRef = useRef<Record<string, number>>(characterVolumes)
  const songLoopOverridesRef = useRef<Record<string, boolean>>(songLoopOverrides)
  const toastTimerRef = useRef<number | null>(null)

  const getOrCreateAudioContext = useCallback((): AudioContext | null => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (!AudioCtx) return null
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {})
      }
      return audioCtxRef.current
    } catch {
      return null
    }
  }, [])

  const computeEffectiveVolume = useCallback((sound: SoundItem | null) => {
    if (!sound) return 1
    const baseVolume = volumesRef.current[sound.id] ?? 1
    const charKey = normalizeCharacterName(sound.character)
    const sceneCharKey = getCharacterVolumeKey(sound.scene, sound.character)
    const charVolume = sceneCharKey
      ? (characterVolumesRef.current[sceneCharKey] ??
        (charKey ? characterVolumesRef.current[charKey] : undefined) ??
        1)
      : 1
    return Math.min(MAX_EXTRA_GAIN, Math.max(0, baseVolume * charVolume))
  }, [])

  const applyVolumeToChannel = useCallback(
    (
      audio: HTMLAudioElement | null,
      graph: AudioGraphNodes | null,
      sound: SoundItem | null,
    ) => {
      if (!audio || !sound) return
      const targetGain = computeEffectiveVolume(sound)
      if (graph) {
        audio.volume = 1
        graph.gain.gain.value = targetGain
      } else {
        audio.volume = Math.min(1, targetGain)
      }
    },
    [computeEffectiveVolume],
  )

  const showNotification = useCallback((message: string, detail?: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }

    setNotification({
      id: Date.now(),
      message,
      detail,
    })

    toastTimerRef.current = window.setTimeout(() => {
      setNotification(null)
      toastTimerRef.current = null
    }, 3400)
  }, [])

  const dismissNotification = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
      toastTimerRef.current = null
    }
    setNotification(null)
  }, [])

  const clearOverlayFade = useCallback(() => {
    if (overlayFadeIntervalRef.current !== null) {
      window.clearInterval(overlayFadeIntervalRef.current)
      overlayFadeIntervalRef.current = null
    }
    isOverlayFadingRef.current = false
  }, [])

  const stopSingleChannel = useCallback((channel: SingleChannelRefs) => {
    if (channel.graphRef.current) {
      try {
        channel.graphRef.current.source.disconnect()
        channel.graphRef.current.gain.disconnect()
      } catch {
        // ignore disconnect errors
      }
      channel.graphRef.current = null
    }

    const currentAudio = channel.audioRef.current
    if (currentAudio) {
      currentAudio.onended = null
      currentAudio.onerror = null
      currentAudio.oncanplay = null
      currentAudio.pause()
      currentAudio.currentTime = 0
      channel.audioRef.current = null
    }
    channel.idRef.current = null
    channel.soundRef.current = null
    channel.setPlayingId(null)
  }, [])

  const startSingleChannelPlayback = useCallback(
    (sound: SoundItem, sceneFolder: string, channel: SingleChannelRefs) => {
      if (!sound.audioPath) return

      const audio = new Audio(sound.audioPath)
      audio.preload = 'auto'
      const shouldLoop =
        sound.id in songLoopOverridesRef.current
          ? Boolean(songLoopOverridesRef.current[sound.id])
          : Boolean(sound.loop)
      audio.loop = shouldLoop

      let graph: AudioGraphNodes | null = null
      const ctx = getOrCreateAudioContext()
      if (ctx) {
        try {
          const source = ctx.createMediaElementSource(audio)
          const gain = ctx.createGain()
          source.connect(gain)
          gain.connect(ctx.destination)
          graph = { source, gain }
        } catch {
          graph = null
        }
      }

      channel.audioRef.current = audio
      channel.idRef.current = sound.id
      channel.soundRef.current = sound
      channel.graphRef.current = graph
      channel.setPlayingId(sound.id)

      applyVolumeToChannel(audio, graph, sound)

      const handleMissingOrFailed = () => {
        if (channel.audioRef.current !== audio) {
          return
        }
        stopSingleChannel(channel)
        setMissingSoundIds((prev) =>
          prev[sound.id] ? prev : { ...prev, [sound.id]: true },
        )
        showNotification(
          `Audio "${sound.name}" belum tersedia`,
          `Tambahkan file ke public/sounds/${sceneFolder}/${sound.fileName}`,
        )
      }

      audio.oncanplay = () => {
        setMissingSoundIds((prev) => {
          if (!prev[sound.id]) return prev
          const next = { ...prev }
          delete next[sound.id]
          return next
        })
      }

      audio.onended = () => {
        if (channel.audioRef.current !== audio) {
          return
        }
        if (channel.idRef === overlayIdRef) {
          clearOverlayFade()
          pendingOverlayRef.current = null
        }
        stopSingleChannel(channel)
      }

      audio.onerror = handleMissingOrFailed

      try {
        const playPromise = audio.play()
        if (playPromise !== undefined) {
          playPromise.catch((err: unknown) => {
            if (channel.audioRef.current !== audio) {
              return
            }
            if (err instanceof DOMException && err.name === 'AbortError') {
              return
            }
            handleMissingOrFailed()
          })
        }
      } catch {
        handleMissingOrFailed()
      }
    },
    [
      applyVolumeToChannel,
      clearOverlayFade,
      getOrCreateAudioContext,
      showNotification,
      stopSingleChannel,
    ],
  )

  const fadeOutOverlayAndMaybePlayNext = useCallback(
    (nextItem: { sound: SoundItem; sceneFolder: string } | null) => {
      pendingOverlayRef.current = nextItem

      // If already fading out, let the active fade finish and launch the latest pendingItem
      if (isOverlayFadingRef.current) {
        return
      }

      const audio = overlayAudioRef.current
      if (!audio) {
        if (nextItem) {
          pendingOverlayRef.current = null
          startSingleChannelPlayback(nextItem.sound, nextItem.sceneFolder, {
            audioRef: overlayAudioRef,
            idRef: overlayIdRef,
            soundRef: overlaySoundRef,
            graphRef: overlayGraphRef,
            setPlayingId: setOverlayPlayingId,
          })
        }
        return
      }

      isOverlayFadingRef.current = true
      const graph = overlayGraphRef.current
      const startGain = graph ? graph.gain.gain.value : audio.volume
      const startTime = performance.now()

      overlayFadeIntervalRef.current = window.setInterval(() => {
        const currentAudio = overlayAudioRef.current
        if (!currentAudio || currentAudio !== audio) {
          clearOverlayFade()
          return
        }

        const elapsed = performance.now() - startTime
        const progress = Math.min(1, elapsed / BACKSOUND_FADE_MS)
        const nextGain = Math.max(0, startGain * (1 - progress))

        if (graph) {
          graph.gain.gain.value = nextGain
        } else {
          currentAudio.volume = Math.min(1, nextGain)
        }

        if (progress >= 1) {
          clearOverlayFade()
          stopSingleChannel({
            audioRef: overlayAudioRef,
            idRef: overlayIdRef,
            soundRef: overlaySoundRef,
            graphRef: overlayGraphRef,
            setPlayingId: setOverlayPlayingId,
          })

          const queued = pendingOverlayRef.current
          pendingOverlayRef.current = null
          if (queued) {
            startSingleChannelPlayback(queued.sound, queued.sceneFolder, {
              audioRef: overlayAudioRef,
              idRef: overlayIdRef,
              soundRef: overlaySoundRef,
              graphRef: overlayGraphRef,
              setPlayingId: setOverlayPlayingId,
            })
          }
        }
      }, FADE_TICK_MS)
    },
    [clearOverlayFade, startSingleChannelPlayback, stopSingleChannel],
  )

  const stopAudio = useCallback(
    (soundId?: string) => {
      const primaryChannel: SingleChannelRefs = {
        audioRef: primaryAudioRef,
        idRef: primaryIdRef,
        soundRef: primarySoundRef,
        graphRef: primaryGraphRef,
        setPlayingId: setPrimaryPlayingId,
      }
      const sfxChannel: SingleChannelRefs = {
        audioRef: sfxAudioRef,
        idRef: sfxIdRef,
        soundRef: sfxSoundRef,
        graphRef: sfxGraphRef,
        setPlayingId: setSfxPlayingId,
      }

      if (soundId) {
        if (primaryIdRef.current === soundId) {
          stopSingleChannel(primaryChannel)
        }
        if (sfxIdRef.current === soundId) {
          stopSingleChannel(sfxChannel)
        }
        if (overlayIdRef.current === soundId) {
          fadeOutOverlayAndMaybePlayNext(null)
        }
        return
      }

      stopSingleChannel(primaryChannel)
      stopSingleChannel(sfxChannel)
      if (overlayAudioRef.current) {
        fadeOutOverlayAndMaybePlayNext(null)
      } else {
        pendingOverlayRef.current = null
      }
    },
    [fadeOutOverlayAndMaybePlayNext, stopSingleChannel],
  )

  const syncActiveVolumes = useCallback(() => {
    applyVolumeToChannel(
      primaryAudioRef.current,
      primaryGraphRef.current,
      primarySoundRef.current,
    )
    applyVolumeToChannel(
      sfxAudioRef.current,
      sfxGraphRef.current,
      sfxSoundRef.current,
    )
    if (!isOverlayFadingRef.current) {
      applyVolumeToChannel(
        overlayAudioRef.current,
        overlayGraphRef.current,
        overlaySoundRef.current,
      )
    }
  }, [applyVolumeToChannel])

  const setSoundVolume = useCallback(
    (soundId: string, volume: number) => {
      const clamped = Math.min(MAX_EXTRA_GAIN, Math.max(0, volume))
      const next = { ...volumesRef.current, [soundId]: clamped }
      volumesRef.current = next
      setVolumes(next)
      try {
        window.localStorage.setItem(SOUND_VOLUMES_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore storage quota errors
      }
      syncActiveVolumes()
    },
    [syncActiveVolumes],
  )

  const setCharacterVolume = useCallback(
    (sceneName: string, characterName: string, volume: number) => {
      const key = getCharacterVolumeKey(sceneName, characterName)
      if (!key) return
      const clamped = Math.min(MAX_EXTRA_GAIN, Math.max(0, volume))
      const next = { ...characterVolumesRef.current, [key]: clamped }
      characterVolumesRef.current = next
      setCharacterVolumes(next)
      try {
        window.localStorage.setItem(CHARACTER_VOLUMES_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore storage quota errors
      }
      syncActiveVolumes()
    },
    [syncActiveVolumes],
  )

  const resetCharacterVolumes = useCallback(() => {
    characterVolumesRef.current = {}
    setCharacterVolumes({})
    try {
      window.localStorage.removeItem(CHARACTER_VOLUMES_STORAGE_KEY)
    } catch {
      // ignore storage errors
    }
    syncActiveVolumes()
  }, [syncActiveVolumes])

  const syncActiveLoops = useCallback(() => {
    const applyLoop = (
      audio: HTMLAudioElement | null,
      sound: SoundItem | null,
    ) => {
      if (!audio || !sound) return
      audio.loop =
        sound.id in songLoopOverridesRef.current
          ? Boolean(songLoopOverridesRef.current[sound.id])
          : Boolean(sound.loop)
    }
    applyLoop(primaryAudioRef.current, primarySoundRef.current)
    applyLoop(sfxAudioRef.current, sfxSoundRef.current)
    applyLoop(overlayAudioRef.current, overlaySoundRef.current)
  }, [])

  const setSongLoop = useCallback(
    (soundId: string, loop: boolean) => {
      const next = { ...songLoopOverridesRef.current, [soundId]: loop }
      songLoopOverridesRef.current = next
      setSongLoopOverrides(next)
      try {
        window.localStorage.setItem(SONG_LOOPS_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore storage quota errors
      }
      syncActiveLoops()
    },
    [syncActiveLoops],
  )

  const resetSongLoops = useCallback(() => {
    songLoopOverridesRef.current = {}
    setSongLoopOverrides({})
    try {
      window.localStorage.removeItem(SONG_LOOPS_STORAGE_KEY)
    } catch {
      // ignore storage errors
    }
    syncActiveLoops()
  }, [syncActiveLoops])

  const playOnSingleChannel = useCallback(
    (sound: SoundItem, sceneFolder: string, channel: SingleChannelRefs) => {
      if (!sound.audioPath) return

      if (channel.idRef.current === sound.id && channel.audioRef.current) {
        if (sound.retriggerOnPress) {
          const existing = channel.audioRef.current
          try {
            existing.currentTime = 0
            const playPromise = existing.play()
            if (playPromise !== undefined) {
              playPromise.catch(() => {})
            }
          } catch {
            // ignore retrigger errors while media is still initializing
          }
          return
        }
        if (sound.stopButtonOnly) {
          return
        }
        stopSingleChannel(channel)
        return
      }

      stopSingleChannel(channel)
      startSingleChannelPlayback(sound, sceneFolder, channel)
    },
    [startSingleChannelPlayback, stopSingleChannel],
  )

  const toggleSound = useCallback(
    (sound: SoundItem, sceneFolder: string) => {
      if (sound.disabled) {
        return
      }

      if (!sound.audioPath) {
        showNotification(
          `${sound.name} (Cue Dialog)`,
          'Dialog karakter ditampilkan di panel deskripsi.',
        )
        return
      }

      // 1. Background / Overlay channel: 2-second fade-out on stop or switch without overlapping
      if (sound.allowOverlay || sound.channel === 'overlay') {
        const overlayChannel: SingleChannelRefs = {
          audioRef: overlayAudioRef,
          idRef: overlayIdRef,
          soundRef: overlaySoundRef,
          graphRef: overlayGraphRef,
          setPlayingId: setOverlayPlayingId,
        }

        if (overlayIdRef.current === sound.id && overlayAudioRef.current) {
          if (sound.stopButtonOnly) {
            return
          }
          fadeOutOverlayAndMaybePlayNext(null)
          return
        }

        if (overlayAudioRef.current) {
          fadeOutOverlayAndMaybePlayNext({ sound, sceneFolder })
          return
        }

        startSingleChannelPlayback(sound, sceneFolder, overlayChannel)
        return
      }

      // 2. Global Sound Effect channel: overlays Scene sounds, but SFX replace each other
      if (sound.channel === 'sfx') {
        playOnSingleChannel(sound, sceneFolder, {
          audioRef: sfxAudioRef,
          idRef: sfxIdRef,
          soundRef: sfxSoundRef,
          graphRef: sfxGraphRef,
          setPlayingId: setSfxPlayingId,
        })
        return
      }

      // 3. Standard Scene channel: replaces previous Scene cue, leaves BGM & SFX intact
      playOnSingleChannel(sound, sceneFolder, {
        audioRef: primaryAudioRef,
        idRef: primaryIdRef,
        soundRef: primarySoundRef,
        graphRef: primaryGraphRef,
        setPlayingId: setPrimaryPlayingId,
      })
    },
    [
      fadeOutOverlayAndMaybePlayNext,
      playOnSingleChannel,
      showNotification,
      startSingleChannelPlayback,
    ],
  )

  const activeSoundIds = useMemo(() => {
    const ids: string[] = []
    if (primaryPlayingId) {
      ids.push(primaryPlayingId)
    }
    if (overlayPlayingId && !ids.includes(overlayPlayingId)) {
      ids.push(overlayPlayingId)
    }
    if (sfxPlayingId && !ids.includes(sfxPlayingId)) {
      ids.push(sfxPlayingId)
    }
    return ids
  }, [overlayPlayingId, primaryPlayingId, sfxPlayingId])

  useEffect(() => {
    return () => {
      clearOverlayFade()
      pendingOverlayRef.current = null
      stopSingleChannel({
        audioRef: primaryAudioRef,
        idRef: primaryIdRef,
        soundRef: primarySoundRef,
        graphRef: primaryGraphRef,
        setPlayingId: setPrimaryPlayingId,
      })
      stopSingleChannel({
        audioRef: sfxAudioRef,
        idRef: sfxIdRef,
        soundRef: sfxSoundRef,
        graphRef: sfxGraphRef,
        setPlayingId: setSfxPlayingId,
      })
      stopSingleChannel({
        audioRef: overlayAudioRef,
        idRef: overlayIdRef,
        soundRef: overlaySoundRef,
        graphRef: overlayGraphRef,
        setPlayingId: setOverlayPlayingId,
      })
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
        audioCtxRef.current = null
      }
    }
  }, [clearOverlayFade, stopSingleChannel])

  return {
    activeSoundIds,
    volumes,
    characterVolumes,
    songLoopOverrides,
    missingSoundIds,
    notification,
    toggleSound,
    stopAudio,
    setSoundVolume,
    setCharacterVolume,
    resetCharacterVolumes,
    setSongLoop,
    resetSongLoops,
    dismissNotification,
  }
}
