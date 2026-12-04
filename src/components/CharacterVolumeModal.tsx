import { useEffect } from 'react'
import type { SceneConfig } from '../types/soundboard'
import { extractCharactersFromScenes } from '../utils/characters'

interface CharacterVolumeModalProps {
  isOpen: boolean
  activeScene: SceneConfig
  scenes: SceneConfig[]
  characterVolumes: Record<string, number>
  onChangeCharacterVolume: (characterName: string, volume: number) => void
  onResetAll: () => void
  onClose: () => void
}

export function CharacterVolumeModal({
  isOpen,
  activeScene,
  scenes,
  characterVolumes,
  onChangeCharacterVolume,
  onResetAll,
  onClose,
}: CharacterVolumeModalProps) {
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
              Volume Suara Tokoh
            </h2>
          </div>

          <div className="settings-modal-header-actions">
            <button
              type="button"
              className="settings-reset-btn"
              onClick={onResetAll}
              title="Kembalikan semua volume tokoh ke 100%"
            >
              Reset 100%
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

        <div className="settings-modal-body">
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
        </div>
      </div>
    </div>
  )
}
