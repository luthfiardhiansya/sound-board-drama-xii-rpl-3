import { useState } from 'react'
import type { PointerEvent } from 'react'
import type { SoundItem } from '../types/soundboard'

interface SoundButtonProps {
  sound: SoundItem
  isPlaying: boolean
  isHighlighted: boolean
  isSpriteFallback: boolean
  volume: number
  onPress: (sound: SoundItem) => void
  onHover: (sound: SoundItem) => void
  onStop: () => void
  onChangeVolume: (volume: number) => void
}

export function SoundButton({
  sound,
  isPlaying,
  isHighlighted,
  isSpriteFallback,
  volume,
  onPress,
  onHover,
  onStop,
  onChangeVolume,
}: SoundButtonProps) {
  const [isPressed, setIsPressed] = useState(false)

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }
    setIsPressed(true)
  }

  const releasePress = () => {
    setIsPressed(false)
  }

  const stateClasses = [
    isPressed ? 'is-pressed' : '',
    isPlaying ? 'is-playing' : '',
    isSpriteFallback ? 'is-sprite-fallback' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const volumePercent = Math.round(volume * 100)

  return (
    <div
      className={`sound-card ${isPlaying ? 'is-playing' : ''} ${isHighlighted ? 'is-selected' : ''
        }`}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') {
          onHover(sound)
        }
      }}
      onFocus={() => onHover(sound)}
    >
      <div className={`instant-wrapper ${stateClasses}`}>
        <div
          className="instant-background"
          style={{ backgroundColor: sound.hexColor }}
          aria-hidden="true"
        />
        <button
          type="button"
          className={`small-button ${stateClasses}`}
          onPointerDown={handlePointerDown}
          onPointerUp={releasePress}
          onPointerLeave={releasePress}
          onPointerCancel={releasePress}
          onClick={() => onPress(sound)}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying && !sound.stopButtonOnly
              ? `Hentikan ${sound.name}`
              : `Putar ${sound.name}`
          }
        />
      </div>

      <button
        type="button"
        className="sound-label-btn"
        onClick={() => onPress(sound)}
      >
        <span className="sound-label">{sound.name}</span>
      </button>

      {isPlaying && (
        <button
          type="button"
          className="sound-stop-btn"
          onClick={onStop}
          aria-label={`Stop ${sound.name}`}
          title={`Hentikan ${sound.name}`}
        >
          <span className="eq-bars small" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="stop-square" aria-hidden="true" />
          <span>Stop</span>
        </button>
      )}

      {sound.hasVolumeControl && (
        <div
          className="card-volume-control"
          onClick={(e) => e.stopPropagation()}
        >
          <label className="card-volume-label" htmlFor={`vol-${sound.id}`}>
            <span>Vol</span>
            <span>{volumePercent}%</span>
          </label>
          <input
            id={`vol-${sound.id}`}
            type="range"
            className="volume-slider"
            min={0}
            max={100}
            step={5}
            value={volumePercent}
            onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
            aria-label={`Volume ${sound.name}`}
          />
        </div>
      )}
    </div>
  )
}
