import { motion } from 'framer-motion'
import { BadgeCheck, Truck, ShieldCheck, RotateCcw } from 'lucide-react'

const features = [
  {
    icon: BadgeCheck,
    title: 'Premium Quality',
    description:
      'Materials sourced from heritage mills and ateliers. Rigorous quality control on every stitch.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Complimentary express shipping on orders over $500. Discreet, insured packaging.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    description:
      'Encrypted checkout with leading providers. Your data stays protected.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description:
      '30-day returns on unworn items. Prepaid labels and concierge support.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
            Why AUREN
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Why Choose Us
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-8 shadow-lg shadow-black/20 ring-1 ring-white/[0.04] backdrop-blur-xl transition-colors duration-300 hover:border-gold/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <f.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
