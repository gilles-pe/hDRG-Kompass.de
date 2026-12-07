import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { hybridDrg2027Codes } from '../data/hybridDrg2027Codes'
import { formatCurrency } from '../utils/formatters'

type Milestone = {
  date: string
  title: string
  text: string
}

const milestones: Milestone[] = [
  {
    date: '15. Oktober 2026',
    title: 'Bundestag beschließt das Ende',
    text: 'Mit dem Gesetz zur Reform der Notfallversorgung und den Änderungen am GKV-Beitragssatzstabilisierungsgesetz wird § 115f SGB V zum 1. Januar 2028 gestrichen.',
  },
  {
    date: '20. November 2026',
    title: 'Bundesrat billigt',
    text: 'Der Bundesrat lässt das Gesetz zur Reform der Notfallversorgung passieren. Ein Vermittlungsausschuss ist nicht nötig.',
  },
  {
    date: '8. Dezember 2026',
    title: 'Vergütungsvereinbarung 2027',
    text: 'GKV-Spitzenverband, KBV und DKG legen die Fallpauschalen für 2027 neu fest, erstmals getrennt nach Fällen mit und ohne Übernachtung. Der Leistungskatalog umfasst dieselben 904 OPS-Kodes wie 2026.',
  },
  {
    date: '1. Januar 2027',
    title: 'Übergangsjahr beginnt',
    text: 'Ab jetzt entscheidet die Übernachtung über die Höhe der Pauschale. Ohne Übernachtung gilt ein eigener, deutlich niedrigerer Betrag.',
  },
  {
    date: '31. März 2027',
    title: 'InEK-Konzept',
    text: 'Das InEK legt das Konzept für die neuen Kurzzeitfallpauschalen vor, berechnet auf Basis der Krankenhaus-Routinedaten.',
  },
  {
    date: '30. April 2027',
    title: 'Einigung der Selbstverwaltung',
    text: 'DKG, GKV-Spitzenverband und PKV-Verband sollen die Grundlagen vereinbaren. Gelingt das nicht, entscheidet die Schiedsstelle innerhalb von drei Wochen.',
  },
  {
    date: '1. Januar 2028',
    title: 'Hybrid-DRG entfällt',
    text: 'Die sektorengleiche Pauschale endet. Krankenhäuser rechnen kurze stationäre Fälle über Kurzzeitfallpauschalen ab.',
  },
]

type PriceExample = {
  label: string
  code: string
  withNight: string
  withoutNight: string
}

const priceExamples: PriceExample[] = [
  { label: 'Eingriffe bei Hernien', code: 'G24N', withNight: '2.607,37 €', withoutNight: '1.784,61 €' },
  { label: 'Andere Eingriffe am Fuß', code: 'I20N', withNight: '2.434,22 €', withoutNight: '1.864,72 €' },
  { label: 'Laparoskopische Cholezystektomie', code: 'H08M', withNight: '3.019,55 €', withoutNight: '1.498,33 €' },
]

const costSteps = [
  'Stückliste je OP-Art: Was liegt tatsächlich auf dem Tisch? Am besten bei fünf bis zehn echten Eingriffen mitschreiben, Verwurf eingeschlossen.',
  'Preise dazu: Einkaufspreise aus Lieferantenrechnungen oder Warenwirtschaft, plus Aufbereitungskosten je Sieb.',
  'Ins Verhältnis setzen: Summe gegen die Pauschale. Der Rest muss Personal, Raum und Gewinn tragen.',
  'Gegenprobe: Das InEK weist für die zugrunde liegende DRG die kalkulierten Sachkosten der Kliniken aus. Daran sieht man, ob man über dem Schnitt liegt.',
]

const levers = [
  'Fallmix durchrechnen. Bei manchen Eingriffen bleibt ohne Übernachtung deutlich weniger als zwei Drittel der bisherigen Pauschale. Ob sich das ambulant noch trägt, zeigt nur die eigene Kostenrechnung.',
  'Übernachtung dort organisieren, wo sie medizinisch passt, etwa über Belegbetten, eine Praxisklinik oder eine Kooperation mit einer Klinik.',
  'Einkauf bündeln: Rahmenverträge oder Einkaufsgemeinschaften mit anderen Praxen und MVZ, Standard-Sets statt Einzelartikel.',
  'Ausfälle vermeiden: Mindestbestand und zweiter Lieferant für kritisches Material. Ein abgesagter OP-Tag kostet mehr als jeder Rabatt.',
  'OP-Saal und Anästhesie mit Nachbarpraxen teilen, um die Fixkosten je Fall zu senken.',
  'Jetzt Daten zu Kosten und Ergebnissen sammeln. Sie sind die Argumente, wenn über die Regelung ab 2028 verhandelt wird.',
]

const practiceChecks = [
  'Mit dem Anbieter der Praxissoftware klären, ob der Grouper für 2027 die neuen Kürzel ohne Übernachtung kennt und zertifiziert ist. Ohne Zuordnung zu einer Hybrid-DRG gibt es keine Pauschale.',
  'OP-Planung für 2028 nicht auf die Hybrid-DRG aufbauen. Danach zählen für Praxen wieder EBM und AOP-Katalog.',
]

const openQuestions = [
  'Ob materialintensive Eingriffe mit der niedrigeren Pauschale ohne Übernachtung in der Praxis wirtschaftlich bleiben. Das hängt stark von den eigenen Einkaufspreisen ab.',
  'Wie die Kurzzeitfallpauschalen konkret aussehen. Das InEK-Konzept kommt erst Ende März 2027.',
  'Ob und wie EBM und AOP-Katalog ab 2028 so weiterentwickelt werden, dass sich ambulante Eingriffe für Praxen weiter lohnen.',
]

const sources = [
  {
    label: 'KBV Praxisnachricht vom 8. Oktober 2026: Hybrid-DRG sollen abgeschafft werden',
    href: 'https://www.kbv.de/praxis/tools-und-services/praxisnachrichten/2026/10-08/aenderungen-am-spargesetz-keine-abschlaege-fuer-haus-und-kinderaerzte-hybrid-drg-sollen-abgeschafft-werden',
  },
  {
    label: 'Hybrid-DRG-Vergütungsvereinbarung 2027 vom 8. Dezember 2026 (PDF, KBV)',
    href: 'https://www.kbv.de/documents/infothek/rechtsquellen/weitere-vertraege/praxen/ambulantes-operieren/hybrid-drg-verguetungsvereinbarung-2027.pdf',
  },
  {
    label: 'WIdO: Hybrid-DRGs im Fokus, e-Paper 15, September 2026 (PDF)',
    href: 'https://www.wido.de/fileadmin/Dateien/Dokumente/Publikationen_Produkte/e-paper/wido_ges_e-paper15_hybrid-drgs_09_2026.pdf',
  },
  {
    label: 'DGVS: Informationen zur Abschaffung der Hybrid-DRG und zu den Kurzzeitfallpauschalen',
    href: 'https://www.dgvs.de/aus-dem-fach/gesundheitspolitik/strukturreform/informationen-zur-abschaffung-der-hybrid-drg/',
  },
  {
    label: 'Ärzte Zeitung vom 20. November 2026: Bundesrat billigt Notfallreform und Änderungen am GKV-Spargesetz',
    href: 'https://www.aerztezeitung.de/Politik/Aenderungen-am-GKV-Spargesetz-sind-mit-der-Notfallreform-nun-auch-beschlossen-465084.html',
  },
]

const codesByArea = hybridDrg2027Codes.reduce<Map<string, typeof hybridDrg2027Codes>>((groups, code) => {
  const group = groups.get(code.leistungsbereich) ?? []
  group.push(code)
  groups.set(code.leistungsbereich, group)
  return groups
}, new Map())

function shareWithoutNight(withNight: number, withoutNight: number) {
  return `${Math.round((withoutNight / withNight) * 100)} %`
}

function HybridDrgWandelPage() {
  useScrollReveal()

  return (
    <div className="page">
      <section className="section">
        <div className="container narrow">
          <p className="eyebrow">Ausblick 2027 und 2028</p>
          <h1>Die Hybrid-DRG läuft aus. Was 2027 gilt und was danach kommt</h1>
          <p>
            Knapp drei Jahre nach ihrer Einführung wird die Hybrid-DRG wieder abgeschafft. Der
            Bundestag hat am 15. Oktober 2026 beschlossen, § 115f SGB V zum 1. Januar 2028 zu
            streichen, der Bundesrat hat am 20. November zugestimmt. Dazwischen liegt 2027 als
            Übergangsjahr. Wie viel ein Eingriff bringt, hängt dann an einer einfachen Frage: Bleibt
            der Patient über Nacht?
          </p>
          <div className="callout">
            <p>
              Für die meisten Praxen heißt das: Eingriffe ohne Übernachtung werden ab Januar 2027
              mit einer eigenen Pauschale vergütet, die sich an den Fallwerten der Praxis orientiert
              und teils nur halb so hoch ist wie bisher. Die gleiche Vergütung für Klinik und Praxis
              endet für sie also faktisch schon ein Jahr vor dem offiziellen Aus.
            </p>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <div className="section-header">
            <h2>2027: Die Übernachtung entscheidet</h2>
            <p>
              Der Leistungskatalog bleibt unverändert: 904 OPS-Kodes, zugeordnet zu 90
              Hybrid-DRGs. Neu ist, dass es für jede Hybrid-DRG zwei Beträge gibt.
            </p>
          </div>
          <div className="grid-2" data-reveal-group>
            <div className="card" data-reveal>
              <h3>Ohne Übernachtung</h3>
              <p>
                Maßgeblich ist der Kalender, nicht die Uhrzeit: Wer am selben Kalendertag aufgenommen
                und entlassen wird, ist ein Fall ohne Übernachtung. Abgerechnet wird dann eine eigene
                Hybrid-DRG ohne Übernachtung, erkennbar an einem neuen vierstelligen Kürzel (etwa G242
                statt G24N). Berechnet
                ist sie mit einem Ambulantisierungsgrad von 100 Prozent, also auf Basis der
                Fallwerte aus der Praxis statt einer Mischung aus Praxis und Klinik.
              </p>
              <p>
                Was in der Pauschale steckt, ändert sich nicht: Sachkosten und Arzneimittel (außer
                Sprechstundenbedarf), Anästhesie, Labor, Histologie, Bildgebung, Nachbeobachtung und
                Abschlussbericht sind enthalten. Nur die Summe ist kleiner. Im Median liegt sie bei
                69 Prozent des Betrags mit Übernachtung, in der Spanne von 37 bis 100 Prozent.
              </p>
            </div>
            <div className="card" data-reveal>
              <h3>Mit mindestens einer Übernachtung</h3>
              <p>
                Hier gilt die reguläre Hybrid-DRG-Fallpauschale. Sie ist pro Fall nur einmal
                berechnungsfähig, unabhängig davon, wie viele Leistungserbringer beteiligt sind.
              </p>
              <p>
                Für Praxen ist dieser Weg nur relevant, wenn sie Patienten über Nacht versorgen, etwa
                über Belegbetten oder eine Kooperation mit einer Klinik.
              </p>
              <p>
                Für beide Wege gilt: Bei Vertragsärzten zählt für die Zuordnung der Tag des Eingriffs.
                Die Nachbehandlung in den 21 Tagen danach rechnen Praxen weiter nach EBM ab, auch
                wenn eine andere Praxis sie übernimmt.
              </p>
            </div>
          </div>
          <div className="card" style={{ marginTop: '2rem' }} data-reveal>
            <h3>Drei Beispiele aus der Vergütungsvereinbarung 2027</h3>
            <ul className="list">
              {priceExamples.map((example) => (
                <li key={example.code}>
                  {example.label} ({example.code}): {example.withNight} mit Übernachtung,{' '}
                  {example.withoutNight} ohne Übernachtung
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Alle 90 Hybrid-DRGs 2027 mit und ohne Übernachtung</h2>
            <p>
              Jede Hybrid-DRG aus Anlage 2a hat in Anlage 2b ein Gegenstück für Fälle ohne
              Übernachtung. Die Tabelle zeigt beide Beträge und wie viel davon ohne Übernachtung
              bleibt.
            </p>
          </div>
          {[...codesByArea.entries()].map(([area, codes]) => (
            <details className="code-group" key={area}>
              <summary>
                {area} <span className="code-group-count">({codes.length})</span>
              </summary>
              <div className="code-table-wrap">
                <table className="code-table">
                  <thead>
                    <tr>
                      <th scope="col">Hybrid-DRG</th>
                      <th scope="col">Kürzel ohne Übernachtung</th>
                      <th scope="col">Mit Übernachtung</th>
                      <th scope="col">Ohne Übernachtung</th>
                      <th scope="col">Anteil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.map((code) => (
                      <tr key={code.codeOhneUebernachtung}>
                        <td>{code.drg}</td>
                        <td>{code.codeOhneUebernachtung}</td>
                        <td>{formatCurrency(code.pauschaleMitUebernachtung)}</td>
                        <td>{formatCurrency(code.pauschaleOhneUebernachtung)}</td>
                        <td>
                          {shareWithoutNight(
                            code.pauschaleMitUebernachtung,
                            code.pauschaleOhneUebernachtung
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
          <p className="global-disclaimer">
            Quelle: Hybrid-DRG-Vergütungsvereinbarung 2027 vom 8. Dezember 2026, Anlage 2a und 2b.
          </p>
        </div>
      </section>

      <section className="section muted">
        <div className="container narrow">
          <h2>Die Marge entsteht im Einkauf</h2>
          <p>
            Ohne Übernachtung sinkt die Pauschale, im Median auf 69 Prozent des bisherigen Betrags.
            Die Sachkosten bleiben trotzdem drin. Bei Eingriffen mit Implantat, Spezialinstrument
            oder Einmal-Set wird der Einkaufspreis damit zu der Größe, die über Gewinn oder Verlust
            entscheidet. Honorar und Personalkosten lassen sich kurzfristig kaum bewegen,
            Materialpreise schon.
          </p>
          <p>
            Genauso wichtig ist die Verfügbarkeit. Fehlt am OP-Tag ein Set oder ein Implantat in der
            passenden Größe, wird der Eingriff verschoben oder er dauert länger. Beides kostet: Der
            Saal steht, das Team ist eingeplant, der Patient kommt ein zweites Mal. Eine Klinik
            fängt das mit Zentrallager und eigener Sterilgutversorgung ab, eine Praxis meist nicht.
          </p>
          <div className="grid-2 marge-grid" data-reveal-group>
            <div className="card" data-reveal>
              <h3>Sachkosten je Eingriff ermitteln</h3>
              <ol className="list">
                {costSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="card" data-reveal>
              <h3>Stellschrauben für 2027</h3>
              <ul className="list">
                {levers.map((lever) => (
                  <li key={lever}>{lever}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Ab 2028: Kurzzeitfallpauschalen statt Hybrid-DRG</h2>
          <p>
            An die Stelle der Hybrid-DRG treten Kurzzeitfallpauschalen nach § 17b Abs. 2a KHG, in der
            Diskussion oft auch Kurzlieger-Pauschale genannt. Der entscheidende Unterschied: Sie sind
            Teil der stationären Krankenhausvergütung, nicht mehr sektorengleich. Sie gelten für
            Krankenhausfälle mit bis zu drei Kalendertagen und höchstens zwei Übernachtungen.
            Leistungen aus dem AOP-Katalog dürfen darüber nicht abgerechnet werden.
          </p>
          <p>
            Für Praxen bedeutet das: Eine gemeinsame Pauschale mit der Klinik gibt es ab 2028 nicht
            mehr. Ambulante Eingriffe laufen wieder über EBM und AOP-Katalog. Ob die neuen
            Pauschalen tatsächlich Anreize setzen, Eingriffe aus dem Krankenhaus in die Praxis zu
            verlagern, ist offen. Die KBV und mehrere Fachverbände sehen in der Abschaffung einen
            Rückschlag für die Ambulantisierung und kritisieren vor allem die fehlende
            Planungssicherheit.
          </p>
        </div>
      </section>

      <section className="section muted">
        <div className="container narrow">
          <h2>Anmerkung: Ein Ende über die Notfallreform</h2>
          <p>
            Das Aus der Hybrid-DRG kam nicht über eine eigene Reform der ambulanten Versorgung. Die
            Koalitionsfraktionen haben es als Änderungsantrag zum GKV-Beitragssatzstabilisierungsgesetz
            eingebracht, beschlossen wurde es zusammen mit dem Gesetz zur Reform der
            Notfallversorgung. Zwischen der Anhörung im Gesundheitsausschuss Anfang Oktober und dem
            Beschluss im Bundestag am 15. Oktober 2026 lag gut eine Woche. Eine breite fachliche
            Debatte über die Zukunft der sektorengleichen Vergütung hat es in dieser Zeit nicht
            gegeben.
          </p>
          <p>
            Dabei zeigen die Zahlen, dass sich etwas bewegt hat. Nach einer Auswertung des WIdO
            wurden 2025 rund 1,35 Millionen Fälle aus dem Hybrid-DRG-Warenkorb abgerechnet, 17
            Prozent mehr als im Vorjahr. In den Praxen stieg die Zahl von 219.200 auf 362.700 Fälle,
            ein Plus von 65 Prozent, in den Kliniken um 6 Prozent. Die Krankenkassen lesen das als
            Mengenausweitung: Die Ausgaben im Warenkorb stiegen um 360 Millionen Euro, knapp zwei
            Drittel davon im vertragsärztlichen Bereich. Man kann dieselben Zahlen auch als das
            lesen, wofür die Hybrid-DRG gedacht war: Eingriffe wandern aus dem Krankenhaus in die
            Praxis.
          </p>
          <p>
            Bleibt die Frage nach den Anreizen. Die Hybrid-DRG hat die Vergütung vom Ort und vom Bett
            entkoppelt. Die Kurzzeitfallpauschalen ab 2028 knüpfen sie wieder an den
            Krankenhausaufenthalt. Ob Eingriffe trotzdem ambulant bleiben, hängt davon ab, wie EBM
            und AOP-Katalog weiterentwickelt werden. Für Praxen und Kliniken, die in OP-Kapazität,
            Personal und Abläufe investiert haben, bleibt nach knapp drei Jahren vor allem ein
            Verlust an Planungssicherheit.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Zeitplan</h2>
          </div>
          <div className="grid-3" data-reveal-group>
            {milestones.map((milestone) => (
              <div className="card" key={milestone.date} data-reveal>
                <p className="eyebrow">{milestone.date}</p>
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container grid-2" data-reveal-group>
          <div data-reveal>
            <h2>Vor dem 1. Januar zu klären</h2>
            <ul className="list">
              {practiceChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2>Was noch offen ist</h2>
            <ul className="list">
              {openQuestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Quellen</h2>
          <ul className="list">
            {sources.map((source) => (
              <li key={source.href}>
                <a className="text-link" href={source.href} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="global-disclaimer">
            Stand: Dezember 2026, auf Basis der Vergütungsvereinbarung vom 8. Dezember 2026 und der
            Leistungskatalog-Vereinbarung vom 31. März 2026. Diese Übersicht ersetzt keine Abrechnungs- oder Rechtsberatung.
            Verbindlich sind die Vereinbarungen der Selbstverwaltung und die Vorgaben Ihrer KV. Wie
            das Prinzip der Hybrid-DRG bisher funktioniert, lesen Sie{' '}
            <Link className="text-link" to="/hybrid-drg">
              hier
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  )
}

export default HybridDrgWandelPage
