'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { pickles } from '@/lib/data'
import PickleCard from '@/components/pickle-card'

export default function PickleShowcase() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Our Pickles</p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
              Bold. Brined. <br className="hidden sm:block" />Irresistible.
            </h2>
          </div>
          <Link
            href="/pickles"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            View all <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>

      {/* Horizontal scroll */}
      <div className="horizontal-scroll px-4 sm:px-6 gap-4 pb-4">
        {pickles.map((pickle, i) => (
          <motion.div
            key={pickle.id}
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="w-60 sm:w-72"
          >
            <PickleCard pickle={pickle} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6">
        <Link
          href="/pickles"
          className="sm:hidden flex items-center gap-2 text-sm font-semibold text-primary"
        >
          View all pickles <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
