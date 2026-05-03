'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { foodItems } from '@/lib/data'
import FoodCard from '@/components/food-card'

export default function KitchenPreview() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Cloud Kitchen</p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
              Fresh. Fast. <br className="hidden sm:block" />Fearlessly Good.
            </h2>
          </div>
          <Link
            href="/kitchen"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            Full menu <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {foodItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <FoodCard item={item} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 sm:hidden"
        >
          <Link
            href="/kitchen"
            className="flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View full menu <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
