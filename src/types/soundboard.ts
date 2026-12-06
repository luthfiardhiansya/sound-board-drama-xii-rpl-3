export type ButtonColor =
  | 'purple'
  | 'light-green'
  | 'green'
  | 'blue'
  | 'red'
  | 'white'
  | 'indigo'
  | 'pink'
  | 'cyan'
  | 'yellow'
  | 'black'

export interface CharacterDialogue {
  title: string
  character: string
  delivery: string
  line: string
}

export interface SoundItem {
  id: string
  name: string
  category: string
  character?: string
  audioInfo?: string
  description: string
  audioPath?: string
  fileName?: string
  scene: string
  color: ButtonColor
  hexColor: string
  dialogue?: CharacterDialogue
  allowOverlay?: boolean
  stopButtonOnly?: boolean
  retriggerOnPress?: boolean
  hasVolumeControl?: boolean
  loop?: boolean
  channel?: 'primary' | 'sfx' | 'overlay'
  disabled?: boolean
}

export interface SceneConfig {
  id: string
  name: string
  subtitle?: string
  folder: string
  description: string
  sounds: SoundItem[]
}
