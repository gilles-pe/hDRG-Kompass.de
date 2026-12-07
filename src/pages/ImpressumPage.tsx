import { SANOOM_URL } from '../utils/sanoom'

function ImpressumPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container narrow">
          <h1>Impressum</h1>
          <p>
            Sanoom GmbH<br />
            Richard-Dehmel-Str. 13<br />
            Hamburg<br />
            Deutschland
          </p>
          <p>
            E-Mail: <a href="mailto:info@sanoom.de">info@sanoom.de</a>
            <br />
            Web: <a href={SANOOM_URL} target="_blank" rel="noopener">sanoom.de</a>
          </p>
          <p>Register: In Eintragung (Platzhalter)</p>
          <p>
            <br />
            Haftungsausschluss: Die bereitgestellten Inhalte dienen der Orientierung. Die Nutzung sowie
            die medizinische und wirtschaftliche Umsetzung erfolgen eigenverantwortlich; eine Haftung
            für die Vollständigkeit oder Richtigkeit der Kalkulationen ist ausgeschlossen.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ImpressumPage
