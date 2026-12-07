import { Link } from 'react-router-dom'
import { SANOOM_URL } from '../utils/sanoom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">hDRG-Kompass.de</div>
          <p className="footer-note">Neutrale Informationsplattform zu Hybrid-DRG für Praxen.</p>
          <p className="footer-note">
            Betrieben von der Sanoom GmbH. Material und Sets für ambulante Eingriffe gibt es auf{' '}
            <a href={SANOOM_URL} target="_blank" rel="noopener">sanoom.de</a>.
          </p>
          <div className="footer-cta">
            <p className="footer-cta-title">Es kann so einfach sein</p>
            <Link className="button primary" to="/kontakt?focus=form&source=footer">
              Gespräch anfragen
            </Link>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <a href={SANOOM_URL} target="_blank" rel="noopener">sanoom.de</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
