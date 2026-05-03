'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

export default function FinalCta() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative bg-card border border-border rounded-3xl px-8 py-16 overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-primary/3 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-primary/40" />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-xs font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Ready to order?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-5xl sm:text-6xl font-black tracking-tight mb-6 text-balance"
          >
            Don&apos;t Just Crave It.
            <br />
            <span className="text-primary glow-neon-text">Order It.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground mb-10 text-balance"
          >
            Handcrafted pickles delivered to your door. Hot food ready in minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/pickles"
              className="group flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-opacity glow-neon w-full sm:w-auto justify-center"
            >
              Order Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard?tab=orders"
              className="flex items-center gap-2 border border-border text-foreground font-semibold px-8 py-4 rounded-2xl hover:border-primary hover:text-primary transition-colors w-full sm:w-auto justify-center"
            >
              <MapPin size={16} /> Track Your Order
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
