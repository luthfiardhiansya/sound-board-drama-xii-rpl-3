import type { SceneConfig, SoundItem } from '../types/soundboard'

interface SoundDescriptionProps {
  scene: SceneConfig
  sound: SoundItem | null
  audioFolder: string
  isPlaying: boolean
  isMissing: boolean
  volume: number
  onTogglePlay: (sound: SoundItem) => void
  onStopAudio: () => void
  onChangeVolume: (volume: number) => void
}

export function SoundDescription({
  scene,
  sound,
  audioFolder,
  isPlaying,
  isMissing,
  volume,
  onTogglePlay,
  onStopAudio,
  onChangeVolume,
}: SoundDescriptionProps) {
  if (!sound) {
    return (
      <aside className="description-panel" aria-label="Deskripsi suara">
        <div className="description-empty">
          <p className="description-eyebrow">Panel Informasi Cue</p>
          <h3 className="description-title">Belum ada tombol dipilih</h3>
          <p className="description-text">
            Arahkan kursor atau ketuk salah satu tombol untuk menampilkan nama pemain, kategori audio, dan deskripsi lengkapnya.
          </p>
        </div>
      </aside>
    )
  }

  const hasAudio = Boolean(sound.audioPath && sound.fileName)
  const roleOrType = sound.character
    ? `Pemain: ${sound.character}`
    : sound.category

  let statusLabel = 'Siap diputar'
  let statusClass = 'is-ready'

  if (!hasAudio) {
    statusLabel = sound.disabled ? 'Belum ada sound' : 'Cue Dialog (Teks)'
    statusClass = sound.disabled ? 'is-missing' : 'is-ready'
  } else if (isPlaying) {
    statusLabel = 'Sedang diputar'
    statusClass = 'is-playing'
  } else if (isMissing) {
    statusLabel = 'Audio belum tersedia'
    statusClass = 'is-missing'
  }

  const volumePercent = Math.round(volume * 100)

  return (
    <aside className="description-panel" aria-label="Deskripsi suara">
      <div className="description-header">
        <div className="description-identity">
          <span
            className="description-color-dot"
            style={{ backgroundColor: sound.hexColor }}
            aria-hidden="true"
          />
          <div>
            <p className="description-eyebrow">{roleOrType}</p>
            <h3 className="description-title">{sound.name}</h3>
          </div>
        </div>

        <span className={`audio-status-badge ${statusClass}`}>
          {isPlaying && (
            <span className="eq-bars small" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          )}
          <span>{statusLabel}</span>
        </span>
      </div>

      <dl className="description-meta-grid">
        <div className="description-meta-item">
          <dt>Scene</dt>
          <dd>
            {sound.scene}
            {sound.scene === scene.name && scene.subtitle
              ? ` — ${scene.subtitle}`
              : ''}
          </dd>
        </div>
        <div className="description-meta-item">
          <dt>{sound.character ? 'Pemain' : 'Jenis Audio'}</dt>
          <dd>{sound.character ?? sound.category}</dd>
        </div>
        {hasAudio && sound.fileName && (
          <div className="description-meta-item">
            <dt>File Audio</dt>
            <dd>
              <code>sounds/{audioFolder}/{sound.fileName}</code>
            </dd>
          </div>
        )}
      </dl>

      {sound.audioInfo && (
        <div className="description-body">
          <span className="description-section-label">Audio</span>
          <p className="description-text">{sound.audioInfo}</p>
        </div>
      )}

      <div className="description-body">
        <span className="description-section-label">
          {sound.dialogue ? 'Konteks & Dialog' : 'Deskripsi Adegan'}
        </span>
        <p className="description-text">{sound.description}</p>
      </div>

      {sound.hasVolumeControl && (
        <div className="description-volume-box">
          <div className="description-volume-header">
            <span className="description-section-label">Volume Audio</span>
            <span className="volume-value">{volumePercent}%</span>
          </div>
          <input
            type="range"
            className="volume-slider"
            min={0}
            max={100}
            step={5}
            value={volumePercent}
            onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
            aria-label={`Atur volume ${sound.name}`}
          />
          {sound.stopButtonOnly && (
            <p className="volume-hint">
              Audio ini tetap berjalan saat tombol lain ditekan. Gunakan tombol Stop untuk menghentikan.
            </p>
          )}
        </div>
      )}

      {sound.dialogue && (
        <div className="dialogue-box">
          <div className="dialogue-header">
            <span className="dialogue-badge">Dialog {sound.dialogue.character}</span>
            <span className="dialogue-title">{sound.dialogue.title}</span>
          </div>
          <p className="dialogue-delivery">{sound.dialogue.delivery}</p>
          <blockquote className="dialogue-quote">
            {sound.dialogue.line}
          </blockquote>
        </div>
      )}

      {hasAudio && (
        <div className="description-actions">
          {isPlaying ? (
            <button
              type="button"
              className="desc-action-btn is-stop"
              onClick={onStopAudio}
            >
              Hentikan Audio
            </button>
          ) : (
            <button
              type="button"
              className="desc-action-btn is-play"
              onClick={() => onTogglePlay(sound)}
            >
              Putar {sound.name}
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
