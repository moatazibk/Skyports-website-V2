import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Preloader from './Preloader'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Preloader />
      <Header />
      <main key={pathname} className="animate-page-transition">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
