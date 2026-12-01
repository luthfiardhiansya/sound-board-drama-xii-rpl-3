import { GLOBAL_SFX_FOLDER } from '../data/scenes'
import type { SceneConfig, SoundItem } from '../types/soundboard'
import { SoundButton } from './SoundButton'
import { SoundDescription } from './SoundDescription'

interface SoundboardProps {
  scene: SceneConfig
  globalSfx: SoundItem[]
  activeSoundIds: string[]
  volumes: Record<string, number>
  selectedSoundId: string | null
  missingSoundIds: Record<string, boolean>
  isSpriteFallback: boolean
  onToggleSound: (sound: SoundItem, sceneFolder: string) => void
  onHoverSound: (sound: SoundItem) => void
  onStopAudio: (soundId?: string) => void
  onChangeVolume: (soundId: string, volume: number) => void
}

export function Soundboard({
  scene,
  globalSfx,
  activeSoundIds,
  volumes,
  selectedSoundId,
  missingSoundIds,
  isSpriteFallback,
  onToggleSound,
  onHoverSound,
  onStopAudio,
  onChangeVolume,
}: SoundboardProps) {
  const allAvailableSounds = [...scene.sounds, ...globalSfx]
  const activeSounds = activeSoundIds
    .map((id) => allAvailableSounds.find((item) => item.id === id))
    .filter((item): item is SoundItem => Boolean(item))

  const detailSound =
    allAvailableSounds.find((item) => item.id === selectedSoundId) ??
    scene.sounds[0] ??
    null

  const isDetailGlobalSfx = globalSfx.some((item) => item.id === detailSound?.id)

  const renderButton = (sound: SoundItem, folder: string) => (
    <SoundButton
      key={sound.id}
      sound={sound}
      isPlaying={activeSoundIds.includes(sound.id)}
      isHighlighted={detailSound?.id === sound.id}
      isSpriteFallback={isSpriteFallback}
      volume={volumes[sound.id] ?? 1}
      onPress={(item) => onToggleSound(item, folder)}
      onHover={onHoverSound}
      onStop={() => onStopAudio(sound.id)}
      onChangeVolume={(value) => onChangeVolume(sound.id, value)}
    />
  )

  return (
    <section
      id="soundboard"
      className="soundboard-panel"
      aria-labelledby="active-scene-heading"
    >
      <div className="soundboard-header">
        <div>
          <div className="scene-eyebrow">
            <span className="scene-status-dot" aria-hidden="true" />
            <span>Active Scene</span>
          </div>
          <h2 id="active-scene-heading" className="soundboard-title">
            {scene.name}
            {scene.subtitle ? (
              <span className="soundboard-title-sub"> — {scene.subtitle}</span>
            ) : null}
          </h2>
          <p className="soundboard-subtitle">
            Urutan cue sesuai adegan ({scene.sounds.length} tombol). Arahkan kursor atau ketuk tombol untuk melihat detail dan memutar audio.
          </p>
        </div>

        <div className="soundboard-actions">
          {activeSounds.length > 0 ? (
            <button
              type="button"
              className="playing-indicator-pill"
              onClick={() => onStopAudio()}
              title="Klik untuk menghentikan semua audio"
            >
              <span className="eq-bars small" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>
                Memutar: {activeSounds.map((item) => item.name).join(' + ')}
              </span>
              <span className="stop-text">Stop</span>
            </button>
          ) : (
            <div className="folder-pill" title={`Folder: public/sounds/${scene.folder}`}>
              <span>sounds/{scene.folder}/</span>
            </div>
          )}
        </div>
      </div>

      <div className="soundboard-workspace">
        <div className="soundboard-left-column">
          <div key={scene.id} className="sound-grid scene-transition">
            {scene.sounds.map((sound) => renderButton(sound, scene.folder))}
          </div>

          <section className="sfx-section" aria-labelledby="global-sfx-heading">
            <div className="sfx-section-header">
              <div>
                <div className="sfx-eyebrow">
                  <span className="sfx-status-dot" aria-hidden="true" />
                  <span>Selalu Tersedia di Semua Scene</span>
                </div>
                <h3 id="global-sfx-heading" className="sfx-section-title">
                  Sound Effect
                </h3>
              </div>

              <div
                className="folder-pill"
                title={`Folder: public/sounds/${GLOBAL_SFX_FOLDER}`}
              >
                <span>sounds/{GLOBAL_SFX_FOLDER}/</span>
              </div>
            </div>

            <div className="sound-grid">
              {globalSfx.map((sound) => renderButton(sound, GLOBAL_SFX_FOLDER))}
            </div>
          </section>
        </div>

        <SoundDescription
          scene={scene}
          sound={detailSound}
          audioFolder={isDetailGlobalSfx ? GLOBAL_SFX_FOLDER : scene.folder}
          isPlaying={detailSound !== null && activeSoundIds.includes(detailSound.id)}
          isMissing={detailSound !== null && Boolean(missingSoundIds[detailSound.id])}
          volume={detailSound ? (volumes[detailSound.id] ?? 1) : 1}
          onTogglePlay={(item) =>
            onToggleSound(item, isDetailGlobalSfx ? GLOBAL_SFX_FOLDER : scene.folder)
          }
          onStopAudio={() => {
            if (detailSound) {
              onStopAudio(detailSound.id)
            }
          }}
          onChangeVolume={(value) => {
            if (detailSound) {
              onChangeVolume(detailSound.id, value)
            }
          }}
        />
      </div>
    </section>
  )
}
