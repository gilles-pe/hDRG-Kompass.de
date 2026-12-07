import { Link } from 'react-router-dom'
import { getBaseUrl } from '../utils/baseUrl'
import { useScrollReveal } from '../hooks/useScrollReveal'
import AiImageBadge from '../components/AiImageBadge'

function HybridDrgPage() {
  useScrollReveal()
  const baseUrl = getBaseUrl()
  const principleImage = `${baseUrl}hDRGPrinzip.webp`

  return (
    <div className="page">
      <section className="section">
        <div className="container narrow">
          <h1>Hybrid-DRG: gleiche Vergütung für gleiche Leistung, bis Ende 2027</h1>
          <aside className="status-notice" aria-label="Aktuelle Änderung">
            <p className="status-notice__title">Die Hybrid-DRG läuft aus</p>
            <p>
              2027 gibt es für jede der 90 Hybrid-DRGs eine eigene, niedrigere Pauschale für Fälle
              ohne Übernachtung. Zum 1. Januar 2028 entfällt die Hybrid-DRG ganz, danach rechnen
              Praxen wieder über EBM und AOP-Katalog ab.
            </p>
            <Link className="text-link" to="/hybrid-drg-2027">
              Was 2027 gilt und was danach kommt
            </Link>
          </aside>
          <h2>Der Grundgedanke</h2>
          <p>
            Schluss mit der finanziellen Unterscheidung zwischen Klinik und Praxis: Hybrid-DRGs (hDRG)
            garantieren für ausgewählte Eingriffe eine identische Vergütung, unabhängig davon, wo die
            Leistung erbracht wird. Das Ziel nach § 115f SGB V ist klar: Ambulante Potenziale sollen
            konsequent gestärkt und Planungssicherheit geschaffen werden.
          </p>
          <div className="principle-grid" data-reveal-group>
            <div className="callout" data-reveal>
              <h3>Die Konsequenz für die Praxis</h3>
              <p>
                Es gilt eine einfache Formel: Eine einheitliche Pauschale pro Fall. Damit verlagert sich
                der Fokus der Wirtschaftlichkeit auf effiziente Abläufe, eine stabile
                Sachkosten-Kalkulation und eine lückenlose Dokumentation.
              </p>
            </div>
            <div className="principle-image" data-reveal>
              <img src={principleImage} alt="hDRG Prinzip" loading="lazy" decoding="async" />
              <AiImageBadge />
            </div>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container grid-2" data-reveal-group>
          <div className="card" data-reveal>
            <h2>Wie das Prinzip funktioniert</h2>
            <h3>Der Katalog gibt den Takt vor</h3>
            <p>
              Nicht jeder Eingriff fällt unter diese Regelung. Ein definierter Katalog legt exakt fest,
              welche Leistungen als Hybrid-DRG vergütet werden. Für diese Eingriffe ist die Erlöshöhe
              fixiert, egal ob der Patient ambulant oder stationär versorgt wird.
            </p>
          </div>
          <div className="card" data-reveal>
            <h2>Alles in einer Pauschale</h2>
            <p>
              Die Vergütung deckt sämtliche Leistungen ab, die im direkten Zusammenhang mit dem Eingriff
              stehen. Der entscheidende Faktor: Auch die Sachkosten sind Teil dieser Pauschale. Das
              bedeutet, dass der wirtschaftliche Erfolg direkt von einem präzisen Materialmanagement
              abhängt.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Was das für das Team bedeutet</h2>
        </div>
        <div className="container grid-2" data-reveal-group>
          <div data-reveal>
            <h3>Für Ärztinnen & Ärzte: Planungssicherheit</h3>
            <p>
              Der größte Vorteil ist der Wegfall der finanziellen Benachteiligung gegenüber Kliniken.
              Durch feste Kataloge lassen sich OP-Programme verlässlich planen. Das schafft endlich den
              nötigen wirtschaftlichen Spielraum für eine hochwertige ambulante Spezialisierung und
              strukturierte Nachsorge.
            </p>
          </div>
          <div data-reveal>
            <h3>Für Praxisteam & MFA: Prozess-Exzellenz</h3>
            <p>
              Die Rolle der MFA wandelt sich zum Prozess-Manager. Da Materialkosten in der Pauschale
              inkludiert sind, werden standardisierte OP-Sets und eine transparente Lagerhaltung kritisch
              für den Ertrag. Eine saubere Dokumentation und eine exakte Zeitsteuerung der Abläufe sichern
              am Ende den Gewinn der Praxis.
            </p>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container narrow">
          <h2>Aktueller Stand</h2>
          <p>
            Das System ist seit dem 1. Januar 2024 aktiv. Der Bewertungsausschuss passt die Regeln
            dynamisch an: Für das Jahr 2027 umfasst die Vergütungsvereinbarung 90 Hybrid-DRGs mit
            unverändert 904 OPS-Kodes. Für jede Hybrid-DRG gibt es zusätzlich eine eigene, niedrigere Fallpauschale für Fälle ohne
            Übernachtung, also mit Aufnahme und Entlassung am selben Kalendertag.
          </p>
          <p>
            Weitere Details zur Abrechnung, Vergütung und zum Leistungskatalog finden Sie hier:{' '}
            <a
              className="text-link"
              href="https://www.kbv.de/praxis/abrechnung/ambulantes-operieren/hybrid-drg"
              target="_blank"
              rel="noreferrer"
            >
              KBV: Hybrid-DRG
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  )
}

export default HybridDrgPage
