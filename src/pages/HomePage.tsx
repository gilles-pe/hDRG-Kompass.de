import { Link } from 'react-router-dom'
import AiImageBadge from '../components/AiImageBadge'
import { getBaseUrl } from '../utils/baseUrl'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { SANOOM_URL } from '../utils/sanoom'

const fachbereiche = [
  { id: 'kardiologie', title: 'Kardiologie', subtitle: 'PCI & Schrittmacher' },
  { id: 'orthopaedie', title: 'Orthopädie & Sportmedizin', subtitle: 'Knie, Schulter, Hand & Fuß' },
  { id: 'viszeralchirurgie', title: 'Viszeralchirurgie', subtitle: 'Hernien & Galle' },
  { id: 'urologie', title: 'Urologie', subtitle: 'TUR-P & Harnstein' },
  { id: 'gynaekologie', title: 'Gynäkologie', subtitle: 'LASH & Mamma' },
  { id: 'gefaesschirurgie', title: 'Gefäßchirurgie', subtitle: 'Varizen' },
  { id: 'hno', title: 'HNO', subtitle: 'Septum/NNH & RF' },
  { id: 'proktologie', title: 'Proktologie', subtitle: 'Hämorrhoiden' },
  { id: 'gastroenterologie', title: 'Gastroenterologie', subtitle: 'ERCP & Koloskopie' },
]

function HomePage() {
  useScrollReveal()
  const baseUrl = getBaseUrl()
  const logoUrl = `${baseUrl}hdrg_kompass.svg`
  const heroImageUrl = `${baseUrl}Ambulantes%20OP%20Zentrum%20Hero%20Pic.jpg`
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-bleed">
          <div
            className="hero-bleed-image"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(9, 26, 55, 0.55), rgba(34, 184, 176, 0.3)), url('${heroImageUrl}')`,
            }}
          />
          <AiImageBadge />
          <div className="container hero-bleed-content">
            <div className="home-hero-layout">
              <div className="hero-glass">
                <div className="hero-kicker">
                  <img className="hero-logo" src={logoUrl} alt="hDRG-Kompass Logo" />
                  <p className="eyebrow">Leitfaden für Praxen und MVZ</p>
                </div>
                <h1>Hybrid-DRG verständlich für Praxen</h1>
                <p className="hero-lead">
                  Ambulantisierung verändert Versorgungsstrukturen. hDRG-Kompass.de bietet Fakten,
                  Praxisperspektive und eine klare Orientierungshilfe.
                </p>
                <div className="home-hero-highlights">
                  <span>103 Hybrid-DRG Codes ab 2026</span>
                  <span>ca. 2 Mio. Eingriffe bis 2030 ambulant</span>
                </div>
                <div className="hero-actions">
                  <Link className="button primary" to="/fachbereiche">
                    Fachbereiche ansehen
                  </Link>
                  <Link className="button secondary" to="/hybrid-drg">
                    Hybrid-DRG erklärt
                  </Link>
                </div>
              </div>
              <aside className="home-hero-panel" aria-label="Hybrid-DRG Kennzahlen">
                <p className="home-hero-panel-eyebrow">Ambulantes OP Zentrum</p>
                <h2>Ihre Chancen im Überblick</h2>
                <ul className="home-hero-panel-list">
                  <li>
                    <strong>Umsatzhebel:</strong> planbare hDRG-Pauschalen pro Fall
                  </li>
                  <li>
                    <strong>Wachstum:</strong> steigendes ambulantes OP-Volumen
                  </li>
                  <li>
                    <strong>Positionierung:</strong> Sichtbarkeit in der Region
                  </li>
                </ul>
                <Link className="home-hero-panel-link" to="/fachbereiche">
                  Zu den Fachbereichen
                </Link>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section quick-select">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Schnellwahl</p>
            <h2>Fachbereiche sofort auswählen</h2>
            <p className="muted">
              Direkt zu den passenden Fachbereichen mit hDRG-Eingriffen, Pauschalen und Checklisten.
            </p>
          </div>
          <div className="quick-list" data-reveal-group>
            {fachbereiche.map((fachbereich, index) => (
              <Link
                className="quick-list-item"
                to={`/fachbereiche#${fachbereich.id}`}
                key={fachbereich.title}
                data-reveal
              >
                <span className="quick-list-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="quick-list-text">
                  <h3 className="quick-list-title">{fachbereich.title}</h3>
                  <span className="quick-list-subtitle">{fachbereich.subtitle}</span>
                </span>
                <span className="quick-list-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" data-reveal-group>
          <div data-reveal>
            <h2>Warum Hybrid-DRG jetzt relevant ist</h2>
            <p>
              Die Krankenhausreform und die neuen hDRG-Pauschalen verlagern bis 2030 rund 2 Millionen
              Eingriffe in den ambulanten Bereich. Mit bereits 103 Hybrid-DRG-Codes (ab 2026) entsteht für
              Praxen damit eine echte Wachstumschance: mehr Fälle, mehr Umsatzpotenzial und die Möglichkeit,
              sich als leistungsstarker Versorger klar zu positionieren. Damit dieses Volumen im Alltag
              profitabel umgesetzt wird, braucht das Team gezielte Unterstützung bei Prozessen,
              Materialmanagement und OP-Organisation.
            </p>
            <p>
              Für das Material haben wir Sanoom aufgebaut: Praxisbedarf und Sets für ambulante
              Eingriffe aus einer Hand.{' '}
              <a className="text-link" href={SANOOM_URL} target="_blank" rel="noopener">
                Zu sanoom.de
              </a>
            </p>
          </div>
          <div className="card" data-reveal>
            <h3>Was Sie hier finden</h3>
            <p>Übersichtliche Fakten, Fachbereiche, Patientenvorteile und praktische Checklisten.</p>
            <Link className="text-link" to="/hybrid-drg">
              Hybrid-DRG erklärt
            </Link>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container grid-3" data-reveal-group>
          <div className="info-tile" data-reveal>
            <h3>Praxis-Perspektive</h3>
            <p>Wie sich hDRG auf Organisation, Ressourcen und Abläufe auswirkt.</p>
          </div>
          <div className="info-tile" data-reveal>
            <h3>Patientenvorteile</h3>
            <p>Weniger Klinikaufenthalt, planbare Abläufe, vertraute Versorgung.</p>
          </div>
          <div className="info-tile" data-reveal>
            <h3>Fachbereiche</h3>
            <p>12 Fachbereiche mit hDRG-Eingriffen, Pauschalen und Checklisten.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
