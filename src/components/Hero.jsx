import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.12 * i,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const heroImage =
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=85&auto=format&fit=crop'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(201,169,98,0.12),transparent)]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-gold/5 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="order-2 lg:order-1">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-gold sm:text-sm"
          >
            Est. 2024 — Milan
          </motion.p>
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-7xl"
          >
            Elevate Your Everyday Style
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-lg text-base font-light leading-relaxed text-white/55 sm:text-lg"
          >
            Timeless silhouettes, exceptional materials, and quiet confidence.
            AUREN curates pieces for those who dress with intention — never
            loud, always unforgettable.
          </motion.p>
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-champagne px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-void shadow-lg shadow-gold/20 transition-shadow hover:shadow-gold/30"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </motion.a>
            <motion.a
              href="#new-arrivals"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.03] px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-white/90 backdrop-blur-sm transition-colors hover:border-gold/40 hover:bg-white/[0.06]"
            >
              Explore New Arrivals
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 32 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto aspect-[3/4] max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-white/[0.08] to-transparent opacity-60 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-slate/80 shadow-2xl shadow-black/50 ring-1 ring-white/[0.04] backdrop-blur-sm">
              <motion.img
                src={heroImage}
                alt="Editorial fashion portrait in luxury tailoring"
                className="h-full w-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
