import { Link } from 'react-router-dom'
import AiImageBadge from '../components/AiImageBadge'
import { GlassCard } from '../components/liquid-glass/glass-card'
import { getBaseUrl } from '../utils/baseUrl'
import { useScrollReveal } from '../hooks/useScrollReveal'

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
  const heroImageUrl = `${baseUrl}Ambulantes-OP-Zentrum-Hero-Pic.webp`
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
              <GlassCard className="hero-glass" tint={0.86} blur={8}>
                <div className="hero-kicker">
                  <img className="hero-logo" src={logoUrl} alt="hDRG-Kompass Logo" />
                  <p className="eyebrow">Leitfaden für Praxen und MVZ</p>
                </div>
                <h1>Hybrid-DRG für Praxen und MVZ</h1>
                <p className="hero-lead">
                  Welche Eingriffe Sie als Hybrid-DRG abrechnen können, was sie pro Fall bringen und
                  was Ihre Praxis dafür braucht. Katalog, Pauschalen und Rechner nach Fachbereich.
                </p>
                <div className="home-hero-highlights">
                  <span>90 Hybrid-DRGs, 904 OPS-Kodes (2027)</span>
                  <span>Ab 2028 entfällt die Hybrid-DRG</span>
                </div>
                <div className="hero-actions">
                  <Link className="button primary" to="/fachbereiche">
                    Fachbereiche ansehen
                  </Link>
                  <Link className="button secondary" to="/hybrid-drg">
                    Hybrid-DRG erklärt
                  </Link>
                </div>
              </GlassCard>
              <GlassCard
                role="complementary"
                className="home-hero-panel"
                aria-label="Hybrid-DRG Kennzahlen"
                tint={0.82}
                blur={10}
                optics={{ tintColor: '#0e2a57' }}
              >
                <p className="home-hero-panel-eyebrow">Stand Dezember 2026</p>
                <h2>Das gilt 2027</h2>
                <ul className="home-hero-panel-list">
                  <li>
                    <strong>Pauschale:</strong> ein fester Betrag pro Fall, Sachkosten inklusive
                  </li>
                  <li>
                    <strong>Ohne Übernachtung:</strong> eigene, niedrigere Pauschale, im Median 69
                    Prozent
                  </li>
                  <li>
                    <strong>Ab 2028:</strong> Hybrid-DRG entfällt, Praxen rechnen wieder über EBM und
                    AOP-Katalog ab
                  </li>
                </ul>
                <Link className="home-hero-panel-link" to="/hybrid-drg-2027">
                  2027 und 2028 im Detail
                </Link>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section className="section quick-select">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Fachbereiche</p>
            <h2>Eingriffe nach Fachbereich</h2>
            <p className="muted">
              Je Fachbereich die Hybrid-DRG-Eingriffe, ihre Pauschalen und die übliche Ausstattung.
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
            <h2>Gleiche Pauschale in Klinik und Praxis, bis Ende 2027</h2>
            <p>
              Seit 2024 werden ausgewählte Eingriffe gleich vergütet, egal ob sie im Krankenhaus oder in
              der Praxis stattfinden. 2027 umfasst der Katalog 90 Hybrid-DRGs mit 904 OPS-Kodes,
              erstmals mit einer eigenen, niedrigeren Pauschale für Fälle ohne Übernachtung. Zum 1.
              Januar 2028 entfällt die Hybrid-DRG. Bis dahin ist die Pauschale fest und deckt auch die
              Sachkosten. Ob sich ein Eingriff für eine Praxis rechnet, hängt deshalb weniger am Preis
              als an den eigenen Abläufen: OP-Sets, Lager, Dokumentation.
            </p>
          </div>
          <div className="card" data-reveal>
            <h3>Das Prinzip</h3>
            <p>
              Was in der Pauschale steckt, welcher Katalog gilt und was das für Ärztinnen, Ärzte und
              MFA bedeutet.
            </p>
            <Link className="text-link" to="/hybrid-drg">
              Hybrid-DRG erklärt
            </Link>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container grid-3" data-reveal-group>
          <div className="info-tile" data-reveal>
            <h3>Für die Praxis</h3>
            <p>
              Die Sachkosten stecken in der Pauschale. OP-Sets, Lager und Einkauf entscheiden deshalb
              mit, ob sich ein Eingriff trägt.
            </p>
          </div>
          <div className="info-tile" data-reveal>
            <h3>Für Patienten</h3>
            <p>Kein Klinikaufenthalt, ein fester OP-Termin und die Praxis, die man schon kennt.</p>
          </div>
          <div className="info-tile" data-reveal>
            <h3>Fachbereiche</h3>
            <p>9 Fachbereiche mit Eingriffen, Pauschalen 2027, Ausstattung und Rechner.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
