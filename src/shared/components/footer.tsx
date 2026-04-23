'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { LEGAL_LINKS, NAV_LINKS, SITE } from '@/shared/constants/site'
import { Logo } from './logo'

export function Footer() {
  const t = useTranslations('nav')
  const tLegal = useTranslations('legal')
  const tFooter = useTranslations('footer')

  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div className="footer-logo">
            <Logo width={185} height={40} />
          </div>
          <p className="footer-tagline">{tFooter('tagline')}</p>
        </div>
        <ul className="footer-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{t(link.key)}</Link>
            </li>
          ))}
        </ul>
        <div className="footer-social">
          <a href="#" className="social-btn" title="LinkedIn">
            in
          </a>
          <a href="#" className="social-btn" title="Instagram">
            ig
          </a>
          <a
            href={SITE.whatsapp}
            className="social-btn"
            title="WhatsApp"
            target="_blank"
            rel="noreferrer"
          >
            wa
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">{tFooter('copyright')}</p>
        <ul className="footer-legal">
          {LEGAL_LINKS.map((link) => {
            const label =
              link.key === 'privacy'
                ? tLegal('privacyLink')
                : link.key === 'terms'
                  ? tLegal('termsLink')
                  : tLegal('optInLink')
            return (
              <li key={link.href}>
                <Link href={link.href}>{label}</Link>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
