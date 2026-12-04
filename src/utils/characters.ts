import type { SceneConfig } from '../types/soundboard'

export function normalizeCharacterName(raw?: string): string | null {
  if (!raw) return null
  const trimmed = raw.trim()
  if (!trimmed) return null

  const lower = trimmed.toLowerCase()
  if (lower.startsWith('andra')) {
    return null
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase()
}

export function extractCharactersFromScenes(
  scenes: SceneConfig[],
  activeSceneId: string,
): { activeSceneCharacters: string[]; otherCharacters: string[] } {
  const activeSet = new Set<string>()
  const allSet = new Set<string>()

  for (const scene of scenes) {
    for (const sound of scene.sounds) {
      const normalized = normalizeCharacterName(sound.character)
      if (!normalized) continue
      allSet.add(normalized)
      if (scene.id === activeSceneId) {
        activeSet.add(normalized)
      }
    }
  }

  const activeSceneCharacters = Array.from(activeSet).sort((a, b) =>
    a.localeCompare(b),
  )
  const otherCharacters = Array.from(allSet)
    .filter((name) => !activeSet.has(name))
    .sort((a, b) => a.localeCompare(b))

  return { activeSceneCharacters, otherCharacters }
}
