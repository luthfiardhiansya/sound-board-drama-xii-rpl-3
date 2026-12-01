import { useEffect } from 'react'
import type { SceneConfig } from '../types/soundboard'

interface SidebarProps {
  scenes: SceneConfig[]
  activeSceneId: string
  onSelectScene: (sceneId: string) => void
  isMobileOpen: boolean
  onCloseMobile: () => void
}

export function Sidebar({
  scenes,
  activeSceneId,
  onSelectScene,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  useEffect(() => {
    if (!isMobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen, onCloseMobile])

  const handleSelect = (sceneId: string) => {
    onSelectScene(sceneId)
    onCloseMobile()
  }

  return (
    <>
      <div
        className={`sidebar-backdrop ${isMobileOpen ? 'is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        id="scene-sidebar"
        className={`sidebar ${isMobileOpen ? 'is-open' : ''}`}
        aria-label="Daftar Scene Soundboard"
      >
        <div className="sidebar-header-mobile">
          <span className="sidebar-mobile-title">Pilih Scene</span>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Tutup sidebar"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">Scenes</p>
          <ul className="scene-list" role="list">
            {scenes.map((scene, index) => {
              const isActive = scene.id === activeSceneId
              return (
                <li key={scene.id}>
                  <button
                    type="button"
                    className={`scene-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelect(scene.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="scene-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="scene-meta">
                      <span className="scene-name">{scene.name}</span>
                      <span className="scene-count">{scene.sounds.length} suara</span>
                    </span>
                    <span className="scene-chevron" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-note">
            <span className="sidebar-note-title">Folder Audio MP3</span>
            <code className="sidebar-note-path">public/sounds/{activeSceneId}/</code>
          </div>
        </div>
      </aside>
    </>
  )
}
