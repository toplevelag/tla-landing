'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { NAV_LINKS } from '@/shared/constants/site'
import { LanguageSwitcher } from './language-switcher'
import { Logo } from './logo'

export function Navbar() {
  const t = useTranslations('nav')
  const navRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      navRef.current?.classList.toggle('scrolled', window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav id="navbar" ref={navRef}>
      <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
        <Logo />
      </Link>
      <ul className={`nav-links ${open ? 'open' : ''}`} id="navlinks">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={() => setOpen(false)}>
              {t(link.key)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <LanguageSwitcher />
        <Link href="/contact#agenda" className="nav-cta">
          {t('scheduleCall')}
        </Link>
      </div>
      <button
        type="button"
        className="hamburger"
        id="hamburger"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}
