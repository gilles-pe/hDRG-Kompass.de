import { useState } from 'react'

const DISMISS_KEY = 'hdrg_announce_banner_dismissed'
const DISMISS_DURATION_MS = 5 * 24 * 60 * 60 * 1000

function shouldShowBanner(): boolean {
  if (typeof window === 'undefined') return true
  const dismissedValue = window.localStorage.getItem(DISMISS_KEY)
  if (!dismissedValue) return true

  const dismissedAt = Number(dismissedValue)
  if (Number.isFinite(dismissedAt)) {
    if (Date.now() - dismissedAt < DISMISS_DURATION_MS) return false
    window.localStorage.removeItem(DISMISS_KEY)
  } else if (dismissedValue === '1') {
    // Legacy value from older behavior: allow banner to show again.
    window.localStorage.removeItem(DISMISS_KEY)
  }
  return true
}

function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(() => shouldShowBanner())

  if (!isVisible) return null

  return (
    <aside className="announce-banner" aria-label="Hinweis zur Studie" data-announce-banner>
      <div className="announce-banner__text">
        <span>
          Ihre Erfahrung hilft doppelt: Für jede Teilnahme an unserer Studie zur
          Hybrid-DRG-Vorbereitung in Praxen spenden wir an ein Kinderhospiz.
        </span>
        <a
          className="announce-banner__cta"
          href="https://form.typeform.com/to/WTmiFoUU"
          target="_blank"
          rel="noreferrer"
        >
          An der Studie teilnehmen
        </a>
      </div>
      <button
        className="announce-banner__close"
        type="button"
        aria-label="Banner schließen"
        onClick={() => {
          setIsVisible(false)
          window.localStorage.setItem(DISMISS_KEY, String(Date.now()))
        }}
      >
        &times;
      </button>
    </aside>
  )
}

export default AnnouncementBanner
