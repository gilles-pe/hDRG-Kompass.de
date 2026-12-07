import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { NOT_FOUND_META, NOT_FOUND_ROBOTS_ID } from '../data/pageMeta'

function NotFoundPage() {
  useEffect(() => {
    document.title = NOT_FOUND_META.title
    const robots = document.createElement('meta')
    robots.id = NOT_FOUND_ROBOTS_ID
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    return () => robots.remove()
  }, [])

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
