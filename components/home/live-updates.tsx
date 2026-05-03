'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Utensils, Sparkles } from 'lucide-react'
import { liveUpdates } from '@/lib/data'

const iconMap = {
  pickle: <Zap size={14} />,
  food: <Utensils size={14} />,
  new: <Sparkles size={14} />,
}

export default function LiveUpdates() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Live Updates</p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight">
              What&apos;s Fresh Right Now
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {liveUpdates.map((update, i) => (
            <motion.div
              key={update.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-2 text-primary mb-3">
                {iconMap[update.type as keyof typeof iconMap]}
                <span className="text-xs font-semibold uppercase tracking-wider">{update.type}</span>
              </div>
              <p className="text-sm font-medium leading-snug mb-3">{update.text}</p>
              <span className="text-xs text-muted-foreground">{update.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
