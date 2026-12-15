import { Outlet, useLocation } from 'react-router-dom'
import { ScrollToTop } from './ScrollToTop'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function Layout() {
  const { pathname } = useLocation()
  const fullBleedApp = pathname === '/map'
  return (
    <>
      <ScrollToTop />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      {!fullBleedApp && <SiteFooter />}
    </>
  )
}
