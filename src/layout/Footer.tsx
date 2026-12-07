import { Link } from 'react-router-dom'
import { SANOOM_URL } from '../utils/sanoom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">hDRG-Kompass.de</div>
          <p className="footer-note">Informationen zur Hybrid-DRG für Praxen und MVZ.</p>
          <p className="footer-note">
            Betrieben von der Sanoom GmbH:{' '}
            <a href={SANOOM_URL} target="_blank" rel="noopener">
              sanoom.de
            </a>
          </p>
          <div className="footer-cta">
            <p className="footer-cta-title">Fragen zur Hybrid-DRG?</p>
            <Link className="button primary" to="/kontakt?focus=form&source=footer">
              Schreiben Sie uns
            </Link>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/customer-access">Angebot des Betreibers</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
