import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { T, useLanguage } from '../context/LanguageContext'
import { NAV_LINKS } from '../lib/nav'

export default function Header() {
  const { isAr, toggleLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const desktopLinkClass = ({ isActive }) =>
    `relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 hover:bg-brand/8 hover:text-brand ${
      isActive ? 'bg-brand/8 text-brand' : 'text-navy'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3.5 font-semibold transition-colors duration-200 ${
      isActive ? 'bg-brand/10 text-brand' : 'text-navy hover:bg-brand/5 hover:text-brand'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] border-b bg-white/95 backdrop-blur-xl transition-[height,box-shadow,border-color] duration-300 ${
        scrolled ? 'h-14 border-line shadow-sm md:h-16' : 'h-[72px] border-transparent md:h-[82px]'
      }`}
    >
      <div className="relative z-10 mx-auto flex h-full w-[min(1180px,calc(100%-2rem))] items-center justify-between gap-6 sm:w-[min(1180px,calc(100%-3rem))]">
        <Link to="/" aria-label="Sky Ports home" className="flex shrink-0 items-center">
          <img src="/assets/skyports-logo.png" alt="Sky Ports" className={`w-auto transition-[height] duration-300 ${scrolled ? 'h-6' : 'h-7 md:h-8'}`} />
        </Link>

        <nav aria-label="Primary navigation" className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-1.5">
            {NAV_LINKS.map((link) =>
              link.href ? (
                <li key={link.en}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full px-3.5 py-2 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-brand/8 hover:text-brand"
                  >
                    <T en={link.en} ar={link.ar} />
                  </a>
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === '/'} className={desktopLinkClass}>
                    <T en={link.en} ar={link.ar} />
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLanguage}
            className="h-[38px] rounded-full border border-navy/15 bg-white px-4 text-sm font-bold text-navy transition-colors duration-200 hover:border-brand/40 hover:text-brand"
          >
            {isAr ? 'English' : 'العربية'}
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="relative h-[38px] w-[38px] rounded-full border border-navy/15 bg-white md:hidden"
          >
            <span className={`mx-auto block h-0.5 w-[18px] bg-navy transition-transform duration-200 ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`mx-auto my-1 block h-0.5 w-[18px] bg-navy transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`mx-auto block h-0.5 w-[18px] bg-navy transition-transform duration-200 ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[998] cursor-default bg-navy-2/45 backdrop-blur-[2px] md:hidden"
        />
      )}

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-4 top-full z-[999] mt-2 rounded-2xl border border-line bg-white p-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) =>
              link.href ? (
                <li key={link.en}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3.5 font-semibold text-navy hover:bg-brand/5 hover:text-brand"
                  >
                    <T en={link.en} ar={link.ar} />
                  </a>
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === '/'} onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
                    <T en={link.en} ar={link.ar} />
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
      )}
    </header>
  )
}
