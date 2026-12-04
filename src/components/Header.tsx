import type { SceneConfig } from '../types/soundboard'

interface HeaderProps {
  activeScene: SceneConfig
  scenes: SceneConfig[]
  onSelectScene: (sceneId: string) => void
  onToggleMobileMenu: () => void
  isMobileMenuOpen: boolean
  isPlaying: boolean
  onStopAudio: () => void
  onOpenSettings: () => void
  hasCustomCharacterVolumes: boolean
}

export function Header({
  activeScene,
  scenes,
  onSelectScene,
  onToggleMobileMenu,
  isMobileMenuOpen,
  isPlaying,
  onStopAudio,
  onOpenSettings,
  hasCustomCharacterVolumes,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={onToggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Tutup menu scene' : 'Buka menu scene'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="scene-sidebar"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>

          <a
            href="#soundboard"
            className="brand"
            onClick={(e) => {
              e.preventDefault()
              onSelectScene(scenes[0].id)
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-dot" />
            </span>
            <span className="brand-text">
              <span className="brand-name">DramaMusikal</span>
              <span className="brand-tag">XII-RPL-3</span>
            </span>
          </a>
        </div>

        <div className="header-center">
          <h1 className="page-tritle">Soundboard</h1>
        </div>

        <nav className="header-nav" aria-label="Navigasi cepat scene">
          <div className="header-scene-pills">
            {scenes.map((scene) => {
              const isActive = scene.id === activeScene.id
              return (
                <button
                  key={scene.id}
                  type="button"
                  className={`header-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectScene(scene.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {scene.name}
                </button>
              )
            })}
          </div>

          {isPlaying && (
            <button
              type="button"
              className="header-stop-btn"
              onClick={onStopAudio}
              title="Hentikan suara yang sedang diputar"
            >
              <span className="stop-square" aria-hidden="true" />
              <span>Stop</span>
            </button>
          )}

          <button
            type="button"
            className={`header-settings-btn ${hasCustomCharacterVolumes ? 'has-custom' : ''}`}
            onClick={onOpenSettings}
            aria-label="Atur volume suara tokoh"
            title="Atur Volume Suara Tokoh"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            {hasCustomCharacterVolumes && (
              <span className="settings-dot" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
