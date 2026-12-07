import { Link } from 'react-router-dom'
import Accordion, { type AccordionItem } from '../components/Accordion'
import AiImageBadge from '../components/AiImageBadge'
import HybridDrgCalculator from '../components/HybridDrgCalculator'
import { hybridDrgProcedures, type HybridDrgProcedure } from '../data/hybridDrgProcedures'

type SectionKey =
  | 'kardiologie'
  | 'orthopaedie'
  | 'viszeralchirurgie'
  | 'urologie'
  | 'gefaesschirurgie'
  | 'gynaekologie'
  | 'hno'
  | 'proktologie'
  | 'gastroenterologie'
  | 'weitere'

const categoryToSection: Record<string, SectionKey> = {
  Kardiologie: 'kardiologie',
  'Kardiologie/Gefäßchirurgie': 'gefaesschirurgie',
  Orthopädie: 'orthopaedie',
  'Orthopädie/Fußchirurgie': 'orthopaedie',
  'Orthopädie/Handchirurgie': 'orthopaedie',
  'Orthopädie/Traumatologie': 'orthopaedie',
  Viszeralchirurgie: 'viszeralchirurgie',
  Allgemeinchirurgie: 'viszeralchirurgie',
  'Allgemeinchirurgie/Hernien': 'viszeralchirurgie',
  Urologie: 'urologie',
  Gynäkologie: 'gynaekologie',
  Gastroenterologie: 'gastroenterologie',
  Proktologie: 'proktologie',
}

function getSectionKey(category: string): SectionKey {
  return categoryToSection[category] ?? 'weitere'
}

function groupProceduresBySection(procedures: HybridDrgProcedure[]) {
  const grouped: Record<SectionKey, HybridDrgProcedure[]> = {
    kardiologie: [],
    orthopaedie: [],
    viszeralchirurgie: [],
    urologie: [],
    gefaesschirurgie: [],
    gynaekologie: [],
    hno: [],
    proktologie: [],
    gastroenterologie: [],
    weitere: [],
  }

  procedures.forEach((procedure) => {
    grouped[getSectionKey(procedure.category)].push(procedure)
  })

  return grouped
}

const proceduresBySection = groupProceduresBySection(hybridDrgProcedures)

const specialties: AccordionItem[] = [
  {
    id: 'kardiologie',
    title: 'Kardiologie (PCI & Schrittmacher)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Ambulante Interventionen sind klinisch etabliert. In der Praxis hängt die Rechnung vor
          allem an den Sachkosten für Katheter, Stents und Aggregate, die in der Pauschale stecken.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Dieselbe Praxis vor, während und nach dem Eingriff</li>
              <li>Fester Termin, kurze Wege</li>
              <li>Kein oder nur ein kurzer stationärer Aufenthalt</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Angiographie-Anlage (LHK)</li>
              <li>Monitoring- und Notfall-Setup</li>
              <li>Strahlenschutz- und Dokumentationsstandard</li>
              <li>Programmiergeräte für Schrittmacher</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.kardiologie}
          calculatorId="kardiologie"
          calculatorLabel="Kardiologie (PCI & Schrittmacher)"
        />
      </div>
    ),
  },
  {
    id: 'orthopaedie',
    title: 'Orthopädie & Sportmedizin (Knie, Schulter, Hand & Fuß)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Knie, Schulter, Hand und Fuß bringen viele Fälle mit ähnlichen Abläufen. Wer Instrumente,
          Sets und OP-Zeiten vereinheitlicht, kennt seine Materialkosten je Eingriff und kann sie
          gegen die Pauschale rechnen.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Knie, Schulter, Hand und Fuß in einer Praxis</li>
              <li>Operateure mit viel Routine im jeweiligen Eingriff</li>
              <li>Früh wieder mobil, mit klar geregelter Nachsorge</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Arthroskopie-Turm</li>
              <li>Fluid-Management</li>
              <li>Shaver- und RF-Systeme</li>
              <li>Standardisierte Lagerung</li>
              <li>Mini-C-Bogen & Hand-Tisch</li>
              <li>Power-Tools & röntgendurchlässiger Tisch</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.orthopaedie}
          calculatorId="orthopaedie"
          calculatorLabel="Orthopädie & Sportmedizin (Knie, Schulter, Hand & Fuß)"
        />
      </div>
    ),
  },
  {
    id: 'viszeralchirurgie',
    title: 'Viszeralchirurgie (Hernien & Galle)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Bei Hernien und Gallenblase kommen viele Fälle zusammen. Mit festen Abläufen und einem
          festen Materialkorb je Eingriff lassen sich die Kosten je Fall gut kontrollieren.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Fester OP-Termin, der nicht dem Klinikbetrieb weichen muss</li>
              <li>Betreuung durch dieselbe Praxis</li>
              <li>Aufwachen und Nachsorge in der Praxis</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Laparoskopie-Turm & CO2-Insufflator</li>
              <li>HF-Chirurgie</li>
              <li>MIC-Instrumente</li>
              <li>Standardisiertes Narkose-Setup</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.viszeralchirurgie}
          calculatorId="viszeralchirurgie"
          calculatorLabel="Viszeralchirurgie (Hernien & Galle)"
        />
      </div>
    ),
  },
  {
    id: 'urologie',
    title: 'Urologie (TUR-P & Harnstein)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Endourologische Eingriffe brauchen Laser, Spüllösungen und oft einen C-Bogen. Ob sie in der
          Praxis gut laufen, hängt an Technik, Aufbereitung und verlässlicher Lieferung.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Diskrete Behandlung in der eigenen Praxis</li>
              <li>Fester Termin, der nicht dem Klinikbetrieb weichen muss</li>
              <li>Behandlung und Nachsorge in derselben Praxis</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Endourologie-Video-Turm</li>
              <li>Laser-System</li>
              <li>Spüllösungen-Logistik und Aufbereitung</li>
              <li>C-Bogen (z. B. URS)</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.urologie}
          calculatorId="urologie"
          calculatorLabel="Urologie (TUR-P & Harnstein)"
        />
      </div>
    ),
  },
  {
    id: 'gefaesschirurgie',
    title: 'Gefäßchirurgie (Varizen)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Varizen-Eingriffe laufen sehr gleichförmig ab. Material und OP-Zeiten lassen sich deshalb gut
          planen.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Kurzer Aufenthalt</li>
              <li>Behandlung in der bekannten Praxis</li>
              <li>Kurze Erholungszeit</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Duplex-Sonographie</li>
              <li>Laser/RF-Generator</li>
              <li>Tumeszenz-Pumpe</li>
              <li>Steriles Setup mit standardisierten Sets</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.gefaesschirurgie}
          calculatorId="gefaesschirurgie"
          calculatorLabel="Gefäßchirurgie (Varizen)"
        />
      </div>
    ),
  },
  {
    id: 'gynaekologie',
    title: 'Gynäkologie (LASH & Mamma)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Viele Patientinnen kennen ihre Praxis seit Jahren. Dem stehen teure Geräte wie
          Laparoskopie-Turm und Morcellator gegenüber, die sich nur bei verlässlicher Auslastung
          rechnen.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Ruhige, bekannte Umgebung bei sensiblen Eingriffen</li>
              <li>Minimal-invasive Verfahren bei passender Indikation</li>
              <li>Nachsorge in derselben Praxis, kurze Wege</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Laparoskopie-Turm</li>
              <li>Morcellator & Instrumente</li>
              <li>Uterus-Manipulator</li>
              <li>Separater Aufwachbereich</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.gynaekologie}
          calculatorId="gynaekologie"
          calculatorLabel="Gynäkologie (LASH & Mamma)"
        />
      </div>
    ),
  },
  {
    id: 'hno',
    title: 'HNO (Septum/NNH & Radiofrequenz)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Eingriffe an Septum und Nasennebenhöhlen laufen weitgehend standardisiert. Feste Regeln für
          Hygiene und Lagerung machen die OP-Planung einfach.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Kein Klinikbetrieb drumherum</li>
              <li>Kurze Terminfenster und feste OP-Zeiten</li>
              <li>Schonende Radiofrequenz-Verfahren</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>HNO-Turm & Shaver</li>
              <li>RF-Generator</li>
              <li>Endoskope/Mikroskop</li>
              <li>TIVA-Anästhesie</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.hno}
          calculatorId="hno"
          calculatorLabel="HNO (Septum/NNH & Radiofrequenz)"
        />
      </div>
    ),
  },
  {
    id: 'proktologie',
    title: 'Proktologie (Fisteln & Rekonstruktion)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Bei proktologischen Eingriffen zählen Diskretion und ein ruhiger Ablauf. Die Eingriffe sind
          meist kurz, die Entlassung folgt schnell.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Diskrete Behandlung in der bekannten Praxis</li>
              <li>Kurzer Eingriff, schnelle Entlassung</li>
              <li>Behandlung und Nachsorge in derselben Praxis</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Steinschnittlagerung</li>
              <li>Rektoskopie-Instrumente</li>
              <li>Stapler-Systeme</li>
              <li>Hygienekonzept</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.proktologie}
          calculatorId="proktologie"
          calculatorLabel="Proktologie (Fisteln & Rekonstruktion)"
        />
      </div>
    ),
  },
  {
    id: 'gastroenterologie',
    title: 'Gastroenterologie (ERCP & Koloskopie)',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          In der Gastroenterologie laufen Hybrid-DRG-Eingriffe neben vielen EBM- und GOÄ-Leistungen.
          Die Aufbereitung der Endoskope muss beides tragen.
        </p>
        <div className="accordion-columns">
          <div>
            <h3>Für Patienten</h3>
            <ul>
              <li>Sedierung in ruhiger, bekannter Umgebung</li>
              <li>Diskrete Vorsorge, die Patienten eher annehmen</li>
              <li>Kurzer Aufenthalt, klare Nachsorge</li>
            </ul>
          </div>
          <div>
            <h3>Ausstattung</h3>
            <ul>
              <li>Endoskopie-Turm</li>
              <li>Aufbereitung (RDG-E)</li>
              <li>CO2-Insufflator</li>
              <li>Notfall-Set</li>
            </ul>
          </div>
        </div>
        <HybridDrgCalculator
          procedures={proceduresBySection.gastroenterologie}
          calculatorId="gastroenterologie"
          calculatorLabel="Gastroenterologie (ERCP & Koloskopie)"
        />
      </div>
    ),
  },
]

if (proceduresBySection.weitere.length) {
  specialties.push({
    id: 'weitere',
    title: 'Weitere Fachbereiche',
    subtitle: 'Hybrid-DRG-Katalog 2027',
    content: (
      <div className="accordion-content">
        <p>
          Weitere Hybrid-DRG-Codes aus dem Katalog 2027, die nicht eindeutig einem der
          Hauptfachbereiche zugeordnet werden konnten.
        </p>
        <HybridDrgCalculator
          procedures={proceduresBySection.weitere}
          calculatorId="weitere"
          calculatorLabel="Weitere Fachbereiche"
        />
      </div>
    ),
  })
}

function FachbereichePage() {
  const baseUrl = import.meta.env.BASE_URL
  const doctorImage = `${baseUrl}Stock.webp`

  return (
    <div className="page">
      <section className="section fach-hero">
        <div className="container split fach-hero-layout">
          <div className="fach-hero-copy">
            <p className="eyebrow">Fachbereiche</p>
            <h1>Hybrid-DRG-Eingriffe nach Fachbereich</h1>
            <p className="hero-lead">
              Für 9 Fachbereiche finden Sie hier die Hybrid-DRG-Eingriffe mit ihrer Pauschale 2027, die
              übliche Ausstattung und einen Rechner für das Jahresvolumen. Gedacht ist das für
              Ärztinnen, Ärzte und MFA, die ambulante Eingriffe planen und durchrechnen.
            </p>
            <p className="muted">
              Alle Angaben ohne Gewähr. Die Rechner ersetzen keine eigene Kalkulation. Fragen
              beantworten wir gern über die{' '}
              <Link className="text-link" to="/kontakt">
                Kontaktseite
              </Link>
              .
            </p>
            <div className="fach-hero-meta">
              <span>9 Fachbereiche</span>
              <span>hDRG-Katalog 2027</span>
              <span>mit Rechner</span>
            </div>
          </div>
          <div className="hero-visuals">
            <div
              className="hero-photo"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(14, 42, 87, 0.22), rgba(34, 184, 176, 0.12)), url('${doctorImage}')`,
              }}
            >
              <AiImageBadge />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" id="accordion">
          <Accordion items={specialties} />
          <p className="global-disclaimer">
            Hinweis: Alle Werte basieren auf der Hybrid-DRG-Vergütungsvereinbarung 2027 (Anlage 2a mit Übernachtung, Anlage 2b ohne Übernachtung), gültig vom 1. Januar bis 31. Dezember 2027.
            Änderungen, Irrtümer und Übertragungsfehler vorbehalten. Die finale Abrechnung erfordert
            eine korrekte medizinische Kodierung (OPS/ICD).
          </p>
        </div>
      </section>
    </div>
  )
}

export default FachbereichePage
