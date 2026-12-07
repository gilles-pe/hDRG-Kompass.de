import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { getBaseUrl } from '../utils/baseUrl'
import { NavBadge } from '../components/glass/LazyGlass'

type NavItem = {
  to: string
  label: string
  end?: boolean
  /** One short word, shown as a Liquid Glass badge next to the label. */
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Start', end: true },
  { to: '/hybrid-drg', label: 'Hybrid-DRG', end: true },
  { to: '/hybrid-drg-2027', label: 'Ausblick 2027', badge: 'Neu' },
  { to: '/kontakt', label: 'Kontakt' },
]

function Header() {
  const [openedOnLocationKey, setOpenedOnLocationKey] = useState<string | null>(null)
  const location = useLocation()
  const logoUrl = `${getBaseUrl()}hdrg_kompass.svg`
  const isMenuOpen = openedOnLocationKey === location.key

  const closeMenu = () => {
    setOpenedOnLocationKey(null)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleMenu = () => {
    setOpenedOnLocationKey((currentKey) => (currentKey === location.key ? null : location.key))
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 721px)')
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpenedOnLocationKey(null)
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange)
    }
  }, [])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/">
          <img className="brand-logo" src={logoUrl} alt="hDRG-Kompass Logo" />
          <span>hDRG-Kompass.de</span>
        </Link>
        <nav className="nav" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={item.badge ? 'nav-link-with-badge' : undefined}
            >
              {item.label}
              {item.badge ? <NavBadge>{item.badge}</NavBadge> : null}
            </NavLink>
          ))}
        </nav>
        <NavLink className="nav-cta desktop-cta" to="/fachbereiche" onClick={scrollToTop}>
          Zu den Fachbereichen
        </NavLink>
        <button
          className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          onClick={toggleMenu}
        >
          <span className="menu-toggle-text">Menü</span>
          <span className="menu-toggle-icon" aria-hidden="true" />
        </button>
      </div>
      <div className={`mobile-nav-shell${isMenuOpen ? ' is-open' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="container">
          <nav className="mobile-nav" id="mobile-nav-panel" aria-label="Hauptnavigation">
            <NavLink
              className="nav-cta mobile-nav-cta"
              to="/fachbereiche"
              onClick={() => {
                closeMenu()
                scrollToTop()
              }}
            >
              Zu den Fachbereichen
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={`mobile-${item.to}`}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={item.badge ? 'nav-link-with-badge' : undefined}
              >
                {item.label}
                {item.badge ? (
                  <NavBadge>{item.badge}</NavBadge>
                ) : null}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
