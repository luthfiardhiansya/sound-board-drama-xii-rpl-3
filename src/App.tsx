import { useState } from 'react'
import { CharacterVolumeModal } from './components/CharacterVolumeModal'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Soundboard } from './components/Soundboard'
import { Toast } from './components/Toast'
import { GLOBAL_SFX, SCENES } from './data/scenes'
import { useSoundPlayer } from './hooks/useSoundPlayer'
import { useSpriteStatus } from './hooks/useSpriteStatus'
import type { SoundItem } from './types/soundboard'

export function App() {
  const [activeSceneId, setActiveSceneId] = useState<string>(SCENES[0].id)
  const [selectedSoundId, setSelectedSoundId] = useState<string | null>(
    SCENES[0].sounds[0]?.id ?? null,
  )
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false)

  const spriteStatus = useSpriteStatus()
  const {
    activeSoundIds,
    volumes,
    characterVolumes,
    songLoopOverrides,
    missingSoundIds,
    notification,
    toggleSound,
    stopAudio,
    setSoundVolume,
    setCharacterVolume,
    resetCharacterVolumes,
    setSongLoop,
    resetSongLoops,
    dismissNotification,
  } = useSoundPlayer()

  const activeScene =
    SCENES.find((scene) => scene.id === activeSceneId) ?? SCENES[0]

  const hasCustomCharacterVolumes =
    Object.values(characterVolumes).some((vol) => Math.abs(vol - 1) > 0.001) ||
    Object.keys(songLoopOverrides).length > 0

  const handleSelectScene = (sceneId: string) => {
    setActiveSceneId(sceneId)
    const nextScene = SCENES.find((scene) => scene.id === sceneId)
    setSelectedSoundId(nextScene?.sounds[0]?.id ?? null)
  }

  const handleToggleSound = (sound: SoundItem, sceneFolder: string) => {
    setSelectedSoundId(sound.id)
    toggleSound(sound, sceneFolder)
  }

  const handleHoverSound = (sound: SoundItem) => {
    setSelectedSoundId(sound.id)
  }

  return (
    <div className="app-shell">
      <Header
        activeScene={activeScene}
        scenes={SCENES}
        onSelectScene={handleSelectScene}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        isMobileMenuOpen={isMobileMenuOpen}
        isPlaying={activeSoundIds.length > 0}
        onStopAudio={() => stopAudio()}
        onOpenSettings={() => setIsSettingsOpen(true)}
        hasCustomCharacterVolumes={hasCustomCharacterVolumes}
      />

      <div className="app-body">
        <Sidebar
          scenes={SCENES}
          activeSceneId={activeScene.id}
          onSelectScene={handleSelectScene}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        <main className="main-content">
          <Soundboard
            scene={activeScene}
            globalSfx={GLOBAL_SFX}
            activeSoundIds={activeSoundIds}
            volumes={volumes}
            selectedSoundId={selectedSoundId}
            missingSoundIds={missingSoundIds}
            isSpriteFallback={spriteStatus === 'failed'}
            onToggleSound={handleToggleSound}
            onHoverSound={handleHoverSound}
            onStopAudio={stopAudio}
            onChangeVolume={setSoundVolume}
          />
        </main>
      </div>

      <CharacterVolumeModal
        isOpen={isSettingsOpen}
        activeScene={activeScene}
        scenes={SCENES}
        characterVolumes={characterVolumes}
        songLoopOverrides={songLoopOverrides}
        onChangeCharacterVolume={setCharacterVolume}
        onResetAll={resetCharacterVolumes}
        onToggleSongLoop={setSongLoop}
        onResetSongLoops={resetSongLoops}
        onClose={() => setIsSettingsOpen(false)}
      />

      <Toast notification={notification} onDismiss={dismissNotification} />
    </div>
  )
}

export default App
