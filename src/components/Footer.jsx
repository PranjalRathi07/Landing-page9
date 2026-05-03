import { motion } from 'framer-motion'
import { Share2, Send, CirclePlay } from 'lucide-react'

const quickLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const social = [
  { icon: Share2, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Send, label: 'X', href: 'https://x.com' },
  { icon: CirclePlay, label: 'YouTube', href: 'https://youtube.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-void/80 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="font-display text-2xl font-semibold tracking-[0.2em] text-white"
            >
              AUREN
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/45">
              Luxury fashion house blending Italian tailoring with modern
              restraint. Designed in Milan, worn worldwide.
            </p>
            <div className="mt-8 flex gap-3">
              {social.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-gold/40 hover:text-gold-light"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Quick links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Visit
            </h3>
            <address className="mt-5 not-italic text-sm leading-relaxed text-white/55">
              Via Montenapoleone 8
              <br />
              20121 Milano MI
              <br />
              Italy
            </address>
            <p className="mt-4 text-sm text-white/45">
              <a
                href="mailto:concierge@auren.studio"
                className="transition-colors hover:text-gold-light"
              >
                concierge@auren.studio
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} AUREN. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white/55">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white/55">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
