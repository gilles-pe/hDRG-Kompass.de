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
          <p>
            Für ausgewählte Eingriffe zahlen die Krankenkassen seit Januar 2024 dieselbe Pauschale,
            egal ob der Patient in der Praxis oder in der Klinik operiert wird. So steht es in § 115f
            SGB V. Die Idee dahinter: Eingriffe, die ambulant gut machbar sind, sollen nicht mehr am
            Bett hängen.
          </p>
          <div className="callout">
            <h2 className="callout-title">Stand Dezember 2026: Die Hybrid-DRG läuft aus</h2>
            <ul className="list">
              <li>
                2027 gibt es für jede der 90 Hybrid-DRGs zwei Beträge. Ohne Übernachtung gilt eine
                eigene, niedrigere Pauschale, im Median 69 Prozent des Betrags mit Übernachtung. Die
                Sachkosten bleiben in beiden enthalten.
              </li>
              <li>
                Zum 1. Januar 2028 wird § 115f SGB V gestrichen. Beschlossen wurde das mit dem Gesetz
                zur Reform der Notfallversorgung.
              </li>
              <li>
                Danach rechnen Krankenhäuser kurze Fälle über Kurzzeitfallpauschalen ab, Praxen wieder
                über EBM und AOP-Katalog.
              </li>
            </ul>
            <p>
              <Link className="button primary" to="/hybrid-drg-2027">
                Was 2027 gilt und was danach kommt
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container narrow">
          <div className="principle-grid" data-reveal-group>
            <div data-reveal>
              <h2>Der Grundgedanke</h2>
              <p>
                Eine Pauschale pro Fall, gleich hoch für Praxis und Klinik. Wer günstiger operiert,
                behält die Differenz. Damit hängt das Ergebnis an drei Dingen: wie gut die Abläufe
                laufen, was das Material kostet und ob die Dokumentation vollständig ist.
              </p>
            </div>
            <div className="principle-image" data-reveal>
              <img src={principleImage} alt="hDRG Prinzip" loading="lazy" decoding="async" />
              <AiImageBadge />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" data-reveal-group>
          <div className="card" data-reveal>
            <h2>Der Katalog legt fest, was dazugehört</h2>
            <p>
              Nicht jeder Eingriff fällt unter die Regelung. Ein jährlich vereinbarter Katalog nennt die
              OPS-Kodes, die als Hybrid-DRG vergütet werden, 2027 sind es 904. Für diese Eingriffe
              steht der Betrag fest, egal wo operiert wird. 2027 kommt die Übernachtung als zweites
              Kriterium dazu.
            </p>
          </div>
          <div className="card" data-reveal>
            <h2>Alles in einer Pauschale</h2>
            <p>
              Die Pauschale deckt alles ab, was direkt zum Eingriff gehört: Anästhesie, Labor,
              Histologie, Nachbeobachtung, Abschlussbericht und auch die Sachkosten. Implantate,
              Einmal-Sets und Nahtmaterial kann man nicht extra abrechnen. Wer seine Materialkosten je
              Eingriff nicht kennt, weiß auch nicht, ob sich der Eingriff lohnt.
            </p>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <h2 className="section-title">Was das für das Team bedeutet</h2>
        </div>
        <div className="container grid-2" data-reveal-group>
          <div data-reveal>
            <h3>Für Ärztinnen und Ärzte</h3>
            <p>
              Der finanzielle Nachteil gegenüber der Klinik fällt weg, solange die Regelung gilt. Mit
              einem festen Katalog lassen sich OP-Programme planen. Diese Planbarkeit endet allerdings
              2028, und schon 2027 sinkt der Betrag für Fälle ohne Übernachtung.
            </p>
          </div>
          <div data-reveal>
            <h3>Für Praxisteam und MFA</h3>
            <p>
              Weil das Material in der Pauschale steckt, wird die Arbeit der MFA wirtschaftlich
              sichtbar: standardisierte OP-Sets, ein Lager mit klaren Mindestbeständen, saubere
              Dokumentation und ein OP-Plan, der hält. Ein fehlendes Set kostet einen verschobenen
              Eingriff.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Quellen und Details</h2>
          <p>
            Die Beträge 2027 stammen aus der Hybrid-DRG-Vergütungsvereinbarung vom 8. Dezember 2026.
            Abrechnung, Leistungskatalog und Rechtsgrundlagen erklärt die{' '}
            <a
              className="text-link"
              href="https://www.kbv.de/praxis/abrechnung/ambulantes-operieren/hybrid-drg"
              target="_blank"
              rel="noreferrer"
            >
              KBV auf ihrer Seite zur Hybrid-DRG
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  )
}

export default HybridDrgPage
