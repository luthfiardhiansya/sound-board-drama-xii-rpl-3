import type { SoundNotification } from '../hooks/useSoundPlayer'

interface ToastProps {
  notification: SoundNotification | null
  onDismiss: () => void
}

export function Toast({ notification, onDismiss }: ToastProps) {
  if (!notification) return null

  return (
    <div
      key={notification.id}
      className="toast-container"
      role="status"
      aria-live="polite"
    >
      <div className="toast-card">
        <span className="toast-icon" aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </span>

        <div className="toast-content">
          <p className="toast-title">{notification.message}</p>
          {notification.detail && (
            <p className="toast-detail">{notification.detail}</p>
          )}
        </div>

        <button
          type="button"
          className="toast-close"
          onClick={onDismiss}
          aria-label="Tutup notifikasi"
        >
          <svg
            width="16"
            height="16"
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
    </div>
  )
}
