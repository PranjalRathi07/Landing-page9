import { motion } from 'framer-motion'

const categories = [
  {
    title: 'Men',
    subtitle: 'Tailoring & essentials',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=85&auto=format&fit=crop',
    href: '#collection',
  },
  {
    title: 'Women',
    subtitle: 'Runway to wardrobe',
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700&q=85&auto=format&fit=crop',
    href: '#collection',
  },
  {
    title: 'Accessories',
    subtitle: 'Finishing touches',
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=700&q=85&auto=format&fit=crop',
    href: '#collection',
  },
  {
    title: 'Luxury Watches',
    subtitle: 'Heritage timepieces',
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=85&auto=format&fit=crop',
    href: '#collection',
  },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function FeaturedCategories() {
  return (
    <section id="collection" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
            Curated worlds
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Featured Categories
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 sm:text-base">
            Discover collections shaped by craft, proportion, and enduring
            style.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {categories.map((cat) => (
            <motion.a
              key={cat.title}
              href={cat.href}
              variants={item}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="group relative block overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] shadow-xl shadow-black/30 ring-1 ring-white/[0.04] backdrop-blur-md"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <motion.img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent opacity-90" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {cat.title}
                </h3>
                <p className="mt-1 text-sm text-white/55">{cat.subtitle}</p>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View —→
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
