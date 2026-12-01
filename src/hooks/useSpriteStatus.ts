import { useEffect, useState } from 'react'

export const MYINSTANTS_SPRITE_URL =
  'https://www.myinstants.com/media/images/transparent_button_small_sprite.png'

export type SpriteLoadStatus = 'loading' | 'loaded' | 'failed'

export function useSpriteStatus(): SpriteLoadStatus {
  const [status, setStatus] = useState<SpriteLoadStatus>('loading')

  useEffect(() => {
    let cancelled = false
    const img = new Image()

    img.onload = () => {
      if (!cancelled) {
        setStatus('loaded')
      }
    }

    img.onerror = () => {
      if (!cancelled) {
        setStatus('failed')
      }
    }

    img.src = MYINSTANTS_SPRITE_URL

    return () => {
      cancelled = true
      img.onload = null
      img.onerror = null
    }
  }, [])

  return status
}
