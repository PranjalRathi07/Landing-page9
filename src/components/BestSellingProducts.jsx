import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Noir Cashmere Overcoat',
    price: '$1,280',
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=85&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Silk Evening Slip Dress',
    price: '$890',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Calfskin Weekender',
    price: '$2,150',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=85&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Chronograph Heritage',
    price: '$4,400',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=85&auto=format&fit=crop',
  },
]

function Rating({ value }) {
  const full = Math.floor(value)
  const hasHalf = value - full >= 0.5
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < full
              ? 'fill-gold text-gold'
              : i === full && hasHalf
                ? 'fill-gold/50 text-gold'
                : 'fill-none text-white/20'
          }`}
          strokeWidth={1.2}
        />
      ))}
      <span className="ml-2 text-xs text-white/45">{value}</span>
    </div>
  )
}

export default function BestSellingProducts() {
  return (
    <section id="new-arrivals" className="relative py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-center text-center sm:mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
            Best sellers
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            Best Selling Products
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 sm:text-base">
            Pieces our clients return to — refined staples with unmistakable
            presence.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 shadow-lg shadow-black/25 ring-1 ring-white/[0.04] backdrop-blur-md transition-shadow duration-500 hover:border-white/[0.12] hover:shadow-2xl hover:shadow-black/40"
            >
              <div className="relative overflow-hidden rounded-xl bg-slate/50">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="px-1 pt-5 pb-2">
                <h3 className="font-display text-lg font-medium text-white">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold tracking-wide text-gold-light">
                    {product.price}
                  </span>
                  <Rating value={product.rating} />
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-5 w-full rounded-full border border-white/15 bg-white/[0.05] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-gold/45 hover:bg-gold/10 hover:text-gold-light"
                >
                  Add to Cart
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
