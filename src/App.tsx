import { useState } from 'react'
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

  const spriteStatus = useSpriteStatus()
  const {
    activeSoundIds,
    volumes,
    missingSoundIds,
    notification,
    toggleSound,
    stopAudio,
    setSoundVolume,
    dismissNotification,
  } = useSoundPlayer()

  const activeScene =
    SCENES.find((scene) => scene.id === activeSceneId) ?? SCENES[0]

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

      <Toast notification={notification} onDismiss={dismissNotification} />
    </div>
  )
}

export default App
