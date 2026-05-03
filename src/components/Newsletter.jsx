import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setEmail('')
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.04] px-6 py-14 shadow-xl shadow-black/30 ring-1 ring-white/[0.05] backdrop-blur-xl sm:px-10 sm:py-16"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <Mail className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h2 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
              Join the inner circle
            </h2>
            <p className="mt-3 text-sm text-white/50 sm:text-base">
              Private drops, early access, and editorial stories — delivered
              with restraint.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row sm:gap-2"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Your email"
                autoComplete="email"
                className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-void/60 px-5 text-sm text-white placeholder:text-white/35 outline-none ring-0 transition-colors focus:border-gold/50"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="min-h-[48px] rounded-full bg-gradient-to-r from-gold to-champagne px-8 text-sm font-semibold uppercase tracking-[0.12em] text-void"
              >
                Subscribe
              </motion.button>
            </form>
            <p className="mt-4 text-xs text-white/35">
              We respect your inbox. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
