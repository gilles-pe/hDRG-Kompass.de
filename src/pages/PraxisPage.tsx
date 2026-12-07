import RevenueCalculator from '../components/RevenueCalculator'
import { useScrollReveal } from '../hooks/useScrollReveal'

const patientBenefits = [
  'Behandlung in der Praxis, die man schon kennt',
  'Kürzere Wege und weniger Wartezeit',
  'Kein Klinikbetrieb drumherum',
  'Meist am selben Tag wieder zu Hause',
]

const requirements = [
  'Feste OP-Tage und klare Zuständigkeiten',
  'Material, das am OP-Tag da ist, und ein zweiter Lieferant für kritische Artikel',
  'Einheitliche Abläufe für MFA und Team, schriftlich festgehalten',
  'Die Sachkosten je Eingriff kennen, nicht nur den Gesamteinkauf',
]

function PraxisPage() {
  useScrollReveal()
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <RevenueCalculator />
        </div>
      </section>

      <section className="section muted">
        <div className="container grid-2" data-reveal-group>
          <div data-reveal>
            <h2>Für Patientinnen und Patienten</h2>
            <ul className="list">
              {patientBenefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2>Voraussetzungen in der Praxis</h2>
            <ul className="list">
              {requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PraxisPage
