import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { getPageMeta, hasPageMeta } from '../data/pageMeta'
import Header from './Header'
import Footer from './Footer'
import AnnouncementBanner from '../components/AnnouncementBanner'

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getPageMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)

    const robotsId = 'robots-noindex'
    const existing = document.getElementById(robotsId)
    if (!hasPageMeta(pathname) && !existing) {
      const robots = document.createElement('meta')
      robots.id = robotsId
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.appendChild(robots)
    } else if (hasPageMeta(pathname) && existing) {
      existing.remove()
    }
  }, [pathname])

  return (
    <div className="site">
      <AnnouncementBanner />
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
