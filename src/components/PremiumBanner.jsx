import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function PremiumBanner() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-charcoal via-slate to-void px-8 py-16 shadow-2xl shadow-black/50 ring-1 ring-white/[0.05] sm:px-12 sm:py-20 lg:px-16"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, rgba(201,169,98,0.15), transparent 45%), radial-gradient(circle at 80% 80%, rgba(212,184,150,0.08), transparent 40%)',
            }}
          />
          <div className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-white/[0.06]" />
          <div className="pointer-events-none absolute -right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-gold/20" />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
              The atelier
            </p>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Crafted for elegance. Designed for confidence.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-white/50 sm:text-base">
              Each piece is developed with master artisans and finished by hand.
              Limited runs. No compromise.
            </p>
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-void transition-colors hover:bg-gold-light"
            >
              Discover the collection
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
