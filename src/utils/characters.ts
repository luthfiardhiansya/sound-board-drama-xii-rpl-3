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

export function getCharacterVolumeKey(
  sceneName: string,
  characterName?: string,
): string | null {
  const normalized = normalizeCharacterName(characterName)
  if (!normalized) return null
  return `${sceneName}::${normalized}`
}

export function extractCharactersByScene(
  scenes: SceneConfig[],
): Array<{ scene: SceneConfig; characters: string[] }> {
  return scenes
    .map((scene) => {
      const charSet = new Set<string>()
      for (const sound of scene.sounds) {
        const normalized = normalizeCharacterName(sound.character)
        if (normalized) {
          charSet.add(normalized)
        }
      }
      const characters = Array.from(charSet).sort((a, b) => a.localeCompare(b))
      return { scene, characters }
    })
    .filter((entry) => entry.characters.length > 0)
}
