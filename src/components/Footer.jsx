import { Link } from 'react-router-dom'
import { T } from '../context/LanguageContext'
import { NAV_LINKS } from '../lib/nav'
import { SP_CONFIG } from '../lib/config'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons'
import { Container } from './ui'

const SOCIALS = [
  { href: SP_CONFIG.social.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: SP_CONFIG.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  { href: SP_CONFIG.social.instagram, label: 'Instagram', Icon: InstagramIcon },
]

export default function Footer() {
  return (
    <footer className="bg-navy-2 pb-6 pt-16 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
          <div>
            <img src="/assets/skyports-logo-white.png" alt="Sky Ports" className="mb-[18px] w-[120px]" />
            <p className="text-white/60">
              <T
                en="Building Egypt's Logistics Future through integrated operations, infrastructure, and technology."
                ar="نبني مستقبل الخدمات اللوجستية في مصر من خلال عمليات متكاملة وبنية تحتية وتكنولوجيا متقدمة."
              />
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">
              <T en="Quick Links" ar="روابط سريعة" />
            </h4>
            <div className="grid gap-2.5">
              {NAV_LINKS.map((link) =>
                link.href ? (
                  <a key={link.en} href={link.href} target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors duration-200 hover:text-brand">
                    <T en={link.en} ar={link.ar} />
                  </a>
                ) : (
                  <Link key={link.to} to={link.to} className="text-white/60 transition-colors duration-200 hover:text-brand">
                    <T en={link.en} ar={link.ar} />
                  </Link>
                ),
              )}
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">
              <T en="Contact" ar="التواصل" />
            </h4>
            <div className="grid gap-2.5">
              <a href={SP_CONFIG.phone.href} className="text-white/60 transition-colors duration-200 hover:text-brand">
                {SP_CONFIG.phone.display}
              </a>
              <a href={`mailto:${SP_CONFIG.email.general}`} className="text-white/60 transition-colors duration-200 hover:text-brand">
                {SP_CONFIG.email.general}
              </a>
              <a href={`mailto:${SP_CONFIG.email.business}`} className="text-white/60 transition-colors duration-200 hover:text-brand">
                {SP_CONFIG.email.business}
              </a>
              <a href={`mailto:${SP_CONFIG.email.careers}`} className="text-white/60 transition-colors duration-200 hover:text-brand">
                {SP_CONFIG.email.careers}
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold text-white">
              <T en="Follow" ar="تابعنا" />
            </h4>
            <div className="flex gap-2.5" aria-label="Social media links">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-200 hover:border-brand/50 hover:text-brand"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-[42px] flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-[22px] text-sm text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} Sky Ports. All Rights Reserved.</span>
          <span>
            <T en="Powered by Technology. Driven by Excellence." ar="مدعومون بالتكنولوجيا. مدفوعون بالتميز." />
          </span>
        </div>
      </Container>
    </footer>
  )
}
