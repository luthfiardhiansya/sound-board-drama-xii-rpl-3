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
  const isDisabled = Boolean(sound.disabled)

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      return
    }
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }
    setIsPressed(true)
  }

  const releasePress = () => {
    setIsPressed(false)
  }

  const stateClasses = [
    isPressed && !isDisabled ? 'is-pressed' : '',
    isPlaying ? 'is-playing' : '',
    isSpriteFallback ? 'is-sprite-fallback' : '',
    isDisabled ? 'is-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const volumePercent = Math.round(volume * 100)

  return (
    <div
      className={`sound-card ${isPlaying ? 'is-playing' : ''} ${
        isHighlighted ? 'is-selected' : ''
      } ${isDisabled ? 'is-disabled' : ''}`}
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
          disabled={isDisabled}
          onPointerDown={handlePointerDown}
          onPointerUp={releasePress}
          onPointerLeave={releasePress}
          onPointerCancel={releasePress}
          onClick={() => {
            if (!isDisabled) {
              onPress(sound)
            }
          }}
          aria-pressed={isDisabled ? undefined : isPlaying}
          aria-label={
            isDisabled
              ? `${sound.name} (belum ada sound)`
              : isPlaying && !sound.stopButtonOnly
                ? `Hentikan ${sound.name}`
                : `Putar ${sound.name}`
          }
        />
      </div>

      <button
        type="button"
        className="sound-label-btn"
        disabled={isDisabled}
        onClick={() => {
          if (!isDisabled) {
            onPress(sound)
          }
        }}
      >
        <span className="sound-label">{sound.name}</span>
        {isDisabled && (
          <span className="sound-unavailable-badge">Belum ada sound</span>
        )}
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
