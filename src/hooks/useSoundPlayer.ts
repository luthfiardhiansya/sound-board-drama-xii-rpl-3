import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import type { SoundItem } from '../types/soundboard'

export interface SoundNotification {
  id: number
  message: string
  detail?: string
}

interface SingleChannelRefs {
  audioRef: MutableRefObject<HTMLAudioElement | null>
  idRef: MutableRefObject<string | null>
  setPlayingId: (id: string | null) => void
}

export function useSoundPlayer() {
  const [primaryPlayingId, setPrimaryPlayingId] = useState<string | null>(null)
  const [sfxPlayingId, setSfxPlayingId] = useState<string | null>(null)
  const [overlayPlayingIds, setOverlayPlayingIds] = useState<Record<string, boolean>>({})
  const [volumes, setVolumes] = useState<Record<string, number>>({})
  const [missingSoundIds, setMissingSoundIds] = useState<Record<string, boolean>>({})
  const [notification, setNotification] = useState<SoundNotification | null>(null)

  const primaryAudioRef = useRef<HTMLAudioElement | null>(null)
  const primaryIdRef = useRef<string | null>(null)

  const sfxAudioRef = useRef<HTMLAudioElement | null>(null)
  const sfxIdRef = useRef<string | null>(null)

  const overlayAudioMapRef = useRef<Record<string, HTMLAudioElement>>({})
  const volumesRef = useRef<Record<string, number>>({})
  const toastTimerRef = useRef<number | null>(null)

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

  const stopSingleChannel = useCallback((channel: SingleChannelRefs) => {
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
    channel.setPlayingId(null)
  }, [])

  const stopOverlayAudio = useCallback((soundId: string) => {
    const audio = overlayAudioMapRef.current[soundId]
    if (audio) {
      audio.onended = null
      audio.onerror = null
      audio.oncanplay = null
      audio.pause()
      audio.currentTime = 0
      delete overlayAudioMapRef.current[soundId]
    }
    setOverlayPlayingIds((prev) => {
      if (!prev[soundId]) return prev
      const next = { ...prev }
      delete next[soundId]
      return next
    })
  }, [])

  const stopAudio = useCallback(
    (soundId?: string) => {
      const primaryChannel: SingleChannelRefs = {
        audioRef: primaryAudioRef,
        idRef: primaryIdRef,
        setPlayingId: setPrimaryPlayingId,
      }
      const sfxChannel: SingleChannelRefs = {
        audioRef: sfxAudioRef,
        idRef: sfxIdRef,
        setPlayingId: setSfxPlayingId,
      }

      if (soundId) {
        if (primaryIdRef.current === soundId) {
          stopSingleChannel(primaryChannel)
        }
        if (sfxIdRef.current === soundId) {
          stopSingleChannel(sfxChannel)
        }
        if (overlayAudioMapRef.current[soundId]) {
          stopOverlayAudio(soundId)
        }
        return
      }

      stopSingleChannel(primaryChannel)
      stopSingleChannel(sfxChannel)
      Object.keys(overlayAudioMapRef.current).forEach((id) => {
        stopOverlayAudio(id)
      })
    },
    [stopOverlayAudio, stopSingleChannel],
  )

  const setSoundVolume = useCallback((soundId: string, volume: number) => {
    const clamped = Math.min(1, Math.max(0, volume))
    volumesRef.current[soundId] = clamped
    setVolumes((prev) => ({ ...prev, [soundId]: clamped }))

    if (primaryIdRef.current === soundId && primaryAudioRef.current) {
      primaryAudioRef.current.volume = clamped
    }
    if (sfxIdRef.current === soundId && sfxAudioRef.current) {
      sfxAudioRef.current.volume = clamped
    }
    if (overlayAudioMapRef.current[soundId]) {
      overlayAudioMapRef.current[soundId].volume = clamped
    }
  }, [])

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

      const audio = new Audio(sound.audioPath)
      audio.preload = 'auto'
      audio.volume = volumesRef.current[sound.id] ?? 1
      channel.audioRef.current = audio
      channel.idRef.current = sound.id
      channel.setPlayingId(sound.id)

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
    [showNotification, stopSingleChannel],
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

      // 1. Persistent / overlay audio track (keeps playing alongside primary & SFX)
      if (sound.allowOverlay || sound.channel === 'overlay') {
        const existingOverlay = overlayAudioMapRef.current[sound.id]
        if (existingOverlay) {
          if (sound.stopButtonOnly) {
            return
          }
          stopOverlayAudio(sound.id)
          return
        }

        const audio = new Audio(sound.audioPath)
        audio.preload = 'auto'
        audio.volume = volumesRef.current[sound.id] ?? 1
        overlayAudioMapRef.current[sound.id] = audio
        setOverlayPlayingIds((prev) => ({ ...prev, [sound.id]: true }))

        const handleOverlayMissing = () => {
          if (overlayAudioMapRef.current[sound.id] !== audio) {
            return
          }
          stopOverlayAudio(sound.id)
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
          if (overlayAudioMapRef.current[sound.id] !== audio) {
            return
          }
          stopOverlayAudio(sound.id)
        }

        audio.onerror = handleOverlayMissing

        try {
          const playPromise = audio.play()
          if (playPromise !== undefined) {
            playPromise.catch((err: unknown) => {
              if (overlayAudioMapRef.current[sound.id] !== audio) {
                return
              }
              if (err instanceof DOMException && err.name === 'AbortError') {
                return
              }
              handleOverlayMissing()
            })
          }
        } catch {
          handleOverlayMissing()
        }
        return
      }

      // 2. Global Sound Effect channel: overlays Scene sounds, but SFX replace each other
      if (sound.channel === 'sfx') {
        playOnSingleChannel(sound, sceneFolder, {
          audioRef: sfxAudioRef,
          idRef: sfxIdRef,
          setPlayingId: setSfxPlayingId,
        })
        return
      }

      // 3. Standard Scene channel: replaces previous Scene sound, leaves SFX & overlay intact
      playOnSingleChannel(sound, sceneFolder, {
        audioRef: primaryAudioRef,
        idRef: primaryIdRef,
        setPlayingId: setPrimaryPlayingId,
      })
    },
    [playOnSingleChannel, showNotification, stopOverlayAudio],
  )

  const activeSoundIds = useMemo(() => {
    const ids = Object.keys(overlayPlayingIds).filter((id) => overlayPlayingIds[id])
    if (primaryPlayingId && !ids.includes(primaryPlayingId)) {
      ids.unshift(primaryPlayingId)
    }
    if (sfxPlayingId && !ids.includes(sfxPlayingId)) {
      ids.push(sfxPlayingId)
    }
    return ids
  }, [overlayPlayingIds, primaryPlayingId, sfxPlayingId])

  useEffect(() => {
    return () => {
      stopAudio()
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [stopAudio])

  return {
    activeSoundIds,
    volumes,
    missingSoundIds,
    notification,
    toggleSound,
    stopAudio,
    setSoundVolume,
    dismissNotification,
  }
}
