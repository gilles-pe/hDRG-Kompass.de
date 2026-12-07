import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container narrow">
          <h1>Seite nicht gefunden</h1>
          <p>
            Diese Adresse gibt es auf hDRG-Kompass.de nicht, oder die Seite wurde verschoben.
          </p>
          <p>
            <Link className="text-link" to="/">
              Zur Startseite
            </Link>{' '}
            oder{' '}
            <Link className="text-link" to="/fachbereiche">
              zu den Fachbereichen
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default NotFoundPage
