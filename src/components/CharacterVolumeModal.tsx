import { useEffect, useState } from 'react'
import type { SceneConfig, SoundItem } from '../types/soundboard'
import { extractCharactersFromScenes } from '../utils/characters'

type SettingsTab = 'volumes' | 'loop'

interface CharacterVolumeModalProps {
  isOpen: boolean
  activeScene: SceneConfig
  scenes: SceneConfig[]
  characterVolumes: Record<string, number>
  songLoopOverrides: Record<string, boolean>
  onChangeCharacterVolume: (characterName: string, volume: number) => void
  onResetAll: () => void
  onToggleSongLoop: (soundId: string, loop: boolean) => void
  onResetSongLoops: () => void
  onClose: () => void
}

function isLoopableMusicCue(sound: SoundItem): boolean {
  return (
    sound.category === 'Lagu' ||
    sound.category === 'Background Music' ||
    Boolean(sound.allowOverlay)
  )
}

export function CharacterVolumeModal({
  isOpen,
  activeScene,
  scenes,
  characterVolumes,
  songLoopOverrides,
  onChangeCharacterVolume,
  onResetAll,
  onToggleSongLoop,
  onResetSongLoops,
  onClose,
}: CharacterVolumeModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('volumes')

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const { activeSceneCharacters, otherCharacters } = extractCharactersFromScenes(
    scenes,
    activeScene.id,
  )

  const activeSceneSongs = activeScene.sounds.filter(isLoopableMusicCue)
  const otherSceneSongs = scenes
    .filter((scene) => scene.id !== activeScene.id)
    .flatMap((scene) => scene.sounds.filter(isLoopableMusicCue))

  const renderCharacterRow = (characterName: string) => {
    const volume = characterVolumes[characterName] ?? 1
    const percent = Math.round(volume * 100)
    const statusClass =
      percent > 100 ? 'is-boost' : percent < 100 ? 'is-adjusted' : ''

    return (
      <div key={characterName} className="char-vol-row">
        <div className="char-vol-info">
          <label
            className="char-vol-name"
            htmlFor={`char-vol-${characterName}`}
          >
            {characterName}
          </label>
          <span className={`char-vol-percent ${statusClass}`}>
            {percent > 100 ? `${percent}% (Boost)` : `${percent}%`}
          </span>
        </div>

        <input
          id={`char-vol-${characterName}`}
          type="range"
          className="volume-slider"
          min={0}
          max={300}
          step={10}
          value={percent}
          onChange={(e) =>
            onChangeCharacterVolume(characterName, Number(e.target.value) / 100)
          }
          aria-label={`Extra volume suara ${characterName}`}
        />
      </div>
    )
  }

  const renderSongLoopRow = (sound: SoundItem, showSceneName: boolean) => {
    const isLooped =
      sound.id in songLoopOverrides
        ? Boolean(songLoopOverrides[sound.id])
        : Boolean(sound.loop)

    return (
      <label
        key={sound.id}
        className={`song-loop-row ${isLooped ? 'is-enabled' : ''}`}
        htmlFor={`song-loop-${sound.id}`}
      >
        <div className="song-loop-meta">
          <span className="song-loop-name">{sound.name}</span>
          <span className="song-loop-sub">
            {showSceneName ? `${sound.scene} · ${sound.category}` : sound.category}
          </span>
        </div>

        <div className="song-loop-control">
          <span className={`song-loop-badge ${isLooped ? 'is-on' : ''}`}>
            {isLooped ? 'Ulangi' : 'Sekali'}
          </span>
          <input
            id={`song-loop-${sound.id}`}
            type="checkbox"
            className="song-loop-checkbox"
            checked={isLooped}
            onChange={(e) => onToggleSongLoop(sound.id, e.target.checked)}
            aria-label={`Ulangi otomatis ${sound.name}`}
          />
          <span className="song-loop-switch" aria-hidden="true" />
        </div>
      </label>
    )
  }

  return (
    <div
      className="settings-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="char-vol-modal-title"
    >
      <div
        className="settings-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-modal-header">
          <div>
            <p className="settings-modal-eyebrow">Pengaturan Audio</p>
            <h2 id="char-vol-modal-title" className="settings-modal-title">
              {activeTab === 'volumes'
                ? 'Volume Suara Tokoh'
                : 'Pengulangan Lagu'}
            </h2>
          </div>

          <div className="settings-modal-header-actions">
            <button
              type="button"
              className="settings-reset-btn"
              onClick={activeTab === 'volumes' ? onResetAll : onResetSongLoops}
              title={
                activeTab === 'volumes'
                  ? 'Kembalikan semua volume tokoh ke 100%'
                  : 'Kembalikan pengaturan pengulangan lagu ke default'
              }
            >
              {activeTab === 'volumes' ? 'Reset 100%' : 'Reset Default'}
            </button>
            <button
              type="button"
              className="settings-close-btn"
              onClick={onClose}
              aria-label="Tutup pengaturan"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="settings-tabs" role="tablist" aria-label="Menu pengaturan">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'volumes'}
            className={`settings-tab-btn ${activeTab === 'volumes' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('volumes')}
          >
            Volume Tokoh
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'loop'}
            className={`settings-tab-btn ${activeTab === 'loop' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('loop')}
          >
            Pengulangan Lagu
          </button>
        </div>

        {activeTab === 'loop' && (
          <p className="settings-modal-desc">
            Aktifkan pengulangan pada lagu yang dipilih agar otomatis berputar
            lagi saat habis dan hanya berhenti ketika tombol Stop ditekan.
          </p>
        )}

        <div className="settings-modal-body">
          {activeTab === 'volumes' ? (
            <>
              {activeSceneCharacters.length > 0 && (
                <div className="char-vol-group">
                  <p className="char-vol-group-label">
                    Tokoh di {activeScene.name}
                  </p>
                  <div className="char-vol-list">
                    {activeSceneCharacters.map(renderCharacterRow)}
                  </div>
                </div>
              )}

              {otherCharacters.length > 0 && (
                <div className="char-vol-group">
                  <p className="char-vol-group-label">Tokoh Scene Lainnya</p>
                  <div className="char-vol-list">
                    {otherCharacters.map(renderCharacterRow)}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {activeSceneSongs.length > 0 && (
                <div className="char-vol-group">
                  <p className="char-vol-group-label">
                    Lagu di {activeScene.name}
                  </p>
                  <div className="char-vol-list">
                    {activeSceneSongs.map((sound) =>
                      renderSongLoopRow(sound, false),
                    )}
                  </div>
                </div>
              )}

              {otherSceneSongs.length > 0 && (
                <div className="char-vol-group">
                  <p className="char-vol-group-label">Lagu Scene Lainnya</p>
                  <div className="char-vol-list">
                    {otherSceneSongs.map((sound) =>
                      renderSongLoopRow(sound, true),
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
