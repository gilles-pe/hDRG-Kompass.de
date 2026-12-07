import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  DoughnutController,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js'
import { Link } from 'react-router-dom'
import AiImageBadge from '../components/AiImageBadge'
import { SANOOM_URL } from '../utils/sanoom'

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  LinearScale,
  Legend,
  Tooltip
)

const FIX_COST_PERCENT = 40

const availabilityChecks = [
  'OP-Sets je Eingriff festlegen: welche Artikel in welchen Größen, wer packt und wer kontrolliert.',
  'Für kritische Artikel wie Implantate in gängigen Größen, Einmalinstrumente und Nahtmaterial einen Mindestbestand mit fester Meldegrenze führen.',
  'Für jeden kritischen Artikel einen zweiten Lieferanten oder ein freigegebenes Alternativprodukt bereithalten.',
  'Das Material am Vortag gegen den OP-Plan prüfen, nicht am OP-Morgen.',
  'Aufbereitungszeiten für Sterilgut und Leihinstrumente in die OP-Planung einrechnen.',
  'Den Verbrauch je Eingriff dokumentieren. Nur so lässt sich der Materialpreis je Fall mit der Pauschale vergleichen.',
  'Verschiebungen und verlängerte Eingriffe wegen fehlenden Materials zählen. Wer sie nicht zählt, unterschätzt ihre Kosten.',
]

function CustomerAccessPage() {
  const drgChartRef = useRef<HTMLCanvasElement | null>(null)
  const marginChartRef = useRef<HTMLCanvasElement | null>(null)
  const drgChartInstance = useRef<Chart | null>(null)
  const marginChartInstance = useRef<Chart | null>(null)

  const [efficiency, setEfficiency] = useState(12)
  const [procurement, setProcurement] = useState(10)
  const [isDocEaseOpen, setIsDocEaseOpen] = useState(false)
  const profitPerc = useMemo(() => Math.max(0, 100 - FIX_COST_PERCENT - efficiency - procurement), [
    efficiency,
    procurement,
  ])
  const profitValue = useMemo(
    () => Math.round(20000 * (profitPerc / 100)),
    [profitPerc]
  )

  const heroImageUrl = `${import.meta.env.BASE_URL}DoctorTablet.webp`
  const docEaseTeaserUrl = `${import.meta.env.BASE_URL}DocEaseTeaser.webp`

  useEffect(() => {
    const drgCanvas = drgChartRef.current
    const marginCanvas = marginChartRef.current

    document.body.classList.add('partner-access-bg')
    if (drgCanvas) {
      const existingCanvasChart = Chart.getChart(drgCanvas)
      if (existingCanvasChart) {
        existingCanvasChart.destroy()
      }
      const existing = drgChartInstance.current
      if (existing && existing.canvas === drgCanvas) {
        // Chart already initialized for this canvas.
      } else {
        if (existing) {
          existing.destroy()
        }
        drgChartInstance.current = new Chart(drgCanvas, {
          type: 'bar',
          data: {
            // Quellen: Ärzteblatt 20.12.2024 (22 Hybrid-DRGs 2025, davon 10 neu), KBV 13.11.2025
            // (69 Hybrid-DRGs 2026), Hybrid-DRG-Vergütungsvereinbarung 2027 (90 Hybrid-DRGs).
            // § 115f SGB V entfällt zum 1. Januar 2028.
            labels: ['2024', '2025', '2026', '2027', '2028: entfällt'],
            datasets: [
              {
                label: 'Hybrid-DRGs',
                data: [12, 22, 69, 90, null],
                backgroundColor: [
                  'rgba(148, 163, 184, 0.8)',
                  'rgba(148, 163, 184, 0.8)',
                  'rgba(148, 163, 184, 0.8)',
                  'rgba(14, 42, 87, 0.9)',
                  'rgba(0, 0, 0, 0)',
                ],
                borderRadius: 6,
                barThickness: 26,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (context) => `Hybrid-DRGs: ${context.parsed.y}`,
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                ticks: { stepSize: 20 },
                grid: { color: 'rgba(226, 232, 240, 0.6)' },
              },
              x: {
                grid: { display: false },
              },
            },
          },
        })
      }
    }

    if (marginCanvas) {
      const existingCanvasChart = Chart.getChart(marginCanvas)
      if (existingCanvasChart) {
        existingCanvasChart.destroy()
      }
      const existing = marginChartInstance.current
      if (existing && existing.canvas === marginCanvas) {
        // Chart already initialized for this canvas.
      } else {
        if (existing) {
          existing.destroy()
        }
        marginChartInstance.current = new Chart(marginCanvas, {
          type: 'doughnut',
          data: {
            labels: ['Ergebnis', 'Einkauf', 'Zeitverlust', 'Fixkosten'],
            datasets: [
              {
                data: [0, 0, 0, FIX_COST_PERCENT],
                backgroundColor: [
                  'rgba(14, 42, 87, 0.85)',
                  'rgba(239, 68, 68, 0.75)',
                  'rgba(74, 143, 240, 0.75)',
                  'rgba(148, 163, 184, 0.7)',
                ],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '78%',
            plugins: {
              legend: { display: false },
            },
          },
        })
      }
    }

    return () => {
      if (drgCanvas) {
        const existingCanvasChart = Chart.getChart(drgCanvas)
        if (existingCanvasChart) {
          existingCanvasChart.destroy()
        }
      }
      if (marginCanvas) {
        const existingCanvasChart = Chart.getChart(marginCanvas)
        if (existingCanvasChart) {
          existingCanvasChart.destroy()
        }
      }
      if (drgChartInstance.current) {
        drgChartInstance.current.destroy()
        drgChartInstance.current = null
      }
      if (marginChartInstance.current) {
        marginChartInstance.current.destroy()
        marginChartInstance.current = null
      }
      document.body.classList.remove('partner-access-bg')
    }
  }, [])

  useEffect(() => {
    if (!marginChartInstance.current) {
      return
    }

    marginChartInstance.current.data.datasets[0].data = [
      profitPerc,
      procurement,
      efficiency,
      FIX_COST_PERCENT,
    ]
    marginChartInstance.current.update()
  }, [efficiency, procurement, profitPerc])

  return (
    <div className="page partner-access customer-access-page">
      <header className="partner-hero">
        <div
          className="partner-hero-media"
          role="img"
          aria-label="Arzt arbeitet digital am Tablet"
          style={{
            backgroundImage: `url('${heroImageUrl}')`,
          }}
        />
        <div className="partner-hero-overlay" />
        <AiImageBadge />
        <div className="container partner-hero-content">
          <span className="eyebrow">Angebot der Sanoom GmbH, Betreiber von hDRG-Kompass.de</span>
          <h1>
            OP-Material, Sets und Praxisbedarf
            <br />
            <span>über eine Plattform bestellt.</span>
          </h1>
          <p className="hero-lead">
            Sanoom liefert Praxis- und Sprechstundenbedarf, OP-Material und auf Wunsch fertig
            gepackte Sets je Eingriff. Dazu kommt DocEase, eine Assistenzsoftware für MFA.
          </p>
          <div className="customer-access-proof">
            <span>Weniger Bestellaufwand für MFA</span>
            <span>Material passend zum OP-Plan</span>
            <span>DSGVO-konforme KI-Assistenz</span>
          </div>
          <div className="customer-access-hero-actions">
            <a className="button primary" href="#oekonomie">
              Zum Rechner
            </a>
            <Link className="button secondary" to="/kontakt?focus=form&source=customer-hero">
              Gespräch anfragen
            </Link>
          </div>
          <div className="customer-access-hero-stats">
            <div className="customer-access-hero-stat">
              <strong>90 Hybrid-DRGs</strong>
              <small>mit 904 OPS-Kodes im Katalog 2027</small>
            </div>
          </div>
        </div>
      </header>

      <section className="section partner-section" id="transformation">
        <div className="container">
          <div className="customer-section-intro">
            <h2>Im Praxisalltag</h2>
          </div>
          <div className="customer-focus-grid">
            <article className="customer-focus-card">
              <h3>Das Material ist da</h3>
              <p>Weniger Lücken am OP-Tag und klarere Abläufe vor und nach dem Eingriff.</p>
            </article>
            <article className="customer-focus-card">
              <h3>Mehr Zeit für Patienten</h3>
              <p>Weniger Suchen, weniger Rückfragen, weniger Bestellschleifen.</p>
            </article>
            <article className="customer-focus-card">
              <h3>Kosten im Blick</h3>
              <p>Bei fester Pauschale bleibt mehr übrig, wenn weniger Zeit und Material verloren gehen.</p>
            </article>
          </div>
          <div className="partner-grid customer-main-grid">
            <div className="partner-card">
              <h2>Wie der Katalog gewachsen ist</h2>
              <p>
                Der Katalog ist schnell gewachsen: von 12 Hybrid-DRGs im Jahr 2024 über 22 in 2025
                und 69 in 2026 auf 90 im Jahr 2027. Zum 1. Januar 2028 entfällt die Hybrid-DRG.
                Ambulante Eingriffe bleiben, abgerechnet wird dann wieder über EBM und
                AOP-Katalog.
              </p>
              <div className="partner-feature-grid customer-mini-metrics">
                <div className="partner-card customer-stat-card">
                  <div className="partner-metric">
                    <span>90</span>
                    <small>Hybrid-DRGs in 2027</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="partner-card customer-chart-card">
              <h3>Hybrid-DRGs pro Jahr</h3>
              <div className="partner-chart customer-drg-chart">
                <canvas
                  ref={drgChartRef}
                  height={260}
                  role="img"
                  aria-label="Hybrid-DRGs pro Jahr: 2024 12, 2025 22, 2026 69, 2027 90. Ab 2028 entfällt die Hybrid-DRG."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section partner-section partner-section--light" id="oekonomie">
        <div className="container">
          <div className="partner-grid customer-main-grid">
            <div className="partner-card">
              <h3>Pauschale, Kosten und Personal</h3>
              <p>
                Die Hybrid-DRG ist eine Pauschale. Jede Minute Leerlauf und jede Fehlbestellung geht
                damit direkt vom Ergebnis ab. Gleichzeitig ist gutes Fachpersonal knapp. Wenn MFA
                weniger Zeit mit Bestellungen und Rückfragen verbringen, bleibt mehr Zeit für die
                Patienten, und der Arbeitstag wird ruhiger.
              </p>
              <div className="partner-feature-grid customer-mini-metrics customer-logic-grid">
                <div className="partner-card customer-logic-card">
                  <h4>Fester Erlös</h4>
                  <p>
                    Wenn der Erlös feststeht, entscheiden die Kosten. Suchzeit und Fehlbestellungen
                    gehen direkt von der Marge ab.
                  </p>
                </div>
                <div className="partner-card customer-logic-card">
                  <h4>Personal halten</h4>
                  <p>
                    Wer im Alltag weniger Stress hat, bleibt eher. Bei knappem Fachpersonal zählt
                    das.
                  </p>
                </div>
              </div>
            </div>
            <div className="partner-card">
              <h3>Ihr Ergebnis pro OP-Tag</h3>
              <div className="partner-chart customer-profit-chart">
                <canvas ref={marginChartRef} />
                <div className="customer-profit-center">
                  <div className="customer-profit-label">Mehrumsatz</div>
                  <div className="customer-profit-value">{profitValue.toLocaleString('de-DE')} €</div>
                  <div className="customer-profit-label customer-profit-label--spaced">
                    Deckungsbeitrag
                  </div>
                  <div className="customer-profit-value">{profitPerc}%</div>
                </div>
              </div>
              <div className="customer-slider-panel">
                <label className="customer-slider-row">
                  <strong>Zeitverlust im Team: {efficiency}%</strong>
                  <input
                    className="customer-slider"
                    type="range"
                    min={5}
                    max={40}
                    value={efficiency}
                    onChange={(event) => setEfficiency(Number(event.target.value))}
                  />
                </label>
                <label className="customer-slider-row">
                  <strong>Einkaufskonditionen: {procurement}%</strong>
                  <input
                    className="customer-slider"
                    type="range"
                    min={5}
                    max={30}
                    value={procurement}
                    onChange={(event) => setProcurement(Number(event.target.value))}
                  />
                </label>
                <div className="customer-profit-highlight">
                  <h4>{profitValue.toLocaleString('de-DE')} €</h4>
                  <p>Ergebnis pro Tag bei 20.000 Euro Umsatz</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section partner-section" id="verfuegbarkeit">
        <div className="container">
          <div className="partner-section-header">
            <h2>Wenn das Set fehlt</h2>
            <p>
              Ab 2027 stecken die Sachkosten in einer kleineren Pauschale. Ein fehlender Artikel
              kostet dann doppelt: Der Eingriff wird verschoben oder dauert länger, und der Saal ist
              trotzdem belegt. Diese Punkte entscheiden, ob am OP-Tag alles da ist.
            </p>
          </div>
          <div className="partner-card">
            <ul className="list">
              {availabilityChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section partner-section" id="loesung">
        <div className="container">
          <div className="partner-section-header">
            <h2>Was Sanoom anbietet</h2>
            <p>
              Material, Logistik und digitale Assistenz für den laufenden Betrieb. Über eine
              Plattform bestellen Sie Praxis- und Sprechstundenbedarf ebenso wie OP-Material für
              Hybrid-DRG-Eingriffe.
            </p>
            <p>
              <a className="text-link" href={SANOOM_URL} target="_blank" rel="noopener">
                Sortiment und Pilotprogramm auf sanoom.de
              </a>
            </p>
          </div>
          <div className="partner-feature-grid customer-solution-grid">
            <div className="partner-card">
              <h3>Material je Eingriff</h3>
              <p>
                Wir liefern Ware und Ausrüstung für bestimmte Eingriffe, auf Wunsch als fertig
                gepackte Sets. Das macht den Start leichter.
              </p>
            </div>
            <div className="partner-card">
              <h3>Eine Bestellung statt vieler Lieferanten</h3>
              <p>
                Sanoom bündelt Hunderte Lieferanten über eine Schnittstelle. Das spart Ihrem Team
                Verwaltungsarbeit.
              </p>
            </div>
            <div className="partner-card">
              <h3>Gemeinsam einkaufen</h3>
              <p>
                Wir bündeln den Bedarf vieler Praxen. Das verringert den Nachteil gegenüber Kliniken
                beim Einkauf.
              </p>
            </div>
            <div className="partner-card">
              <h3>Mehr Fälle, feste Abläufe</h3>
              <p>
                Hohe Fallzahlen gehen nur mit festen Abläufen. Wir liefern die Logistik dafür, damit
                Eingriffe und Erlös in Ihrer Praxis oder Ihrem MVZ bleiben.
              </p>
            </div>
          </div>

          <div className="customer-spacer" />

          <div className="partner-cta-card customer-main-cta">
            <h2>Sprechen wir über Ihre Praxis</h2>
            <p>
              Wenn Sie mehr ambulante Eingriffe übernehmen wollen, sprechen wir gern über Material,
              Sets und Abläufe in Ihrer Praxis oder Ihrem MVZ.
            </p>
            <Link className="button primary" to="/kontakt?focus=form&source=customer-cta">
              Gespräch anfragen
            </Link>
          </div>

          <div className="customer-spacer" />

          <div className="partner-cta customer-docease">
            <span className="eyebrow">DocEase</span>
            <h2>DocEase: Assistenzsoftware für MFA</h2>
            <p>
              DocEase hilft MFA am Arbeitsplatz bei Verwaltungsaufgaben und greift dabei auf die SOPs
              Ihrer Praxis zurück. Die Software ist DSGVO-konform und ein überschaubarer Einstieg in
              KI im Praxisalltag.
            </p>
            <a className="button primary" href="https://docease.my-ai.coach/">
              DocEase ausprobieren
            </a>
            <div
              style={{
                marginTop: '1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.2rem',
                alignItems: 'center',
              }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsDocEaseOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    setIsDocEaseOpen(true)
                  }
                }}
                style={{
                  position: 'relative',
                  maxWidth: '220px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(14, 42, 87, 0.22)',
                  boxShadow: '0 16px 30px rgba(5, 14, 30, 0.14)',
                  cursor: 'pointer',
                }}
                aria-label="DocEase Teaser vergrößern"
              >
                <img
                  src={docEaseTeaserUrl}
                  alt="DocEase Teaser"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', display: 'block' }}
                />
                <AiImageBadge />
              </div>
              <ul className="customer-docease-list">
                <li>Abgesicherter Chatassistent, DSGVO-konform</li>
                <li>Ihre Praxis-SOPs als digitales Nachschlagewerk</li>
                <li>Digitaler Coach für Ihr Team</li>
                <li>Trainingstool für Ihre Praxis / MVZ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {isDocEaseOpen && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsDocEaseOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
              setIsDocEaseOpen(false)
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 14, 30, 0.8)',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            zIndex: 999,
          }}
          aria-label="DocEase Teaser schließen"
        >
          <button
            type="button"
            aria-label="Schließen"
            onClick={(event) => {
              event.stopPropagation()
              setIsDocEaseOpen(false)
            }}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              width: '32px',
              height: '32px',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              background: 'rgba(5, 14, 30, 0.65)',
              color: '#fff',
              fontSize: '18px',
              fontWeight: 700,
              lineHeight: 1,
              cursor: 'pointer',
            }}
          >
            ×
          </button>
          <div style={{ position: 'relative', maxWidth: 'min(1100px, 92vw)', maxHeight: '80vh' }}>
            <img
              src={docEaseTeaserUrl}
              alt="DocEase Teaser groß"
              style={{
                display: 'block',
                maxWidth: 'min(1100px, 92vw)',
                maxHeight: '80vh',
                borderRadius: '18px',
                boxShadow: '0 30px 70px rgba(0, 0, 0, 0.35)',
                background: '#fff',
              }}
            />
            <AiImageBadge />
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerAccessPage
