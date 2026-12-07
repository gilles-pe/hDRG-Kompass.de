import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { getPageMeta, NOT_FOUND_ROBOTS_ID } from '../data/pageMeta'
import Header from './Header'
import Footer from './Footer'
import AnnouncementBanner from '../components/AnnouncementBanner'
import { SiteToaster } from '../components/glass/LazyGlass'

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    // The 404 page sets its own title; child effects run before this one.
    if (document.getElementById(NOT_FOUND_ROBOTS_ID)) return
    const meta = getPageMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])

  return (
    <div className="site">
      <AnnouncementBanner />
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <SiteToaster />
    </div>
  )
}

export default Layout
