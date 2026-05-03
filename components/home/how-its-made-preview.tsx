'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Handpicked & Carefully Sourced',
    desc: 'We select every cut of chicken and pork with care, along with fresh local ingredients — nothing bulk, nothing rushed. Every batch starts with quality you can trust.',
  },
  {
    step: '02',
    title: 'Slow-Crafted in Small Batches',
    desc: 'Prepared by hand, in small quantities, using traditional methods. Every step is closely monitored to maintain consistency, flavor, and authenticity.',
  },
  {
    step: '03',
    title: 'Fresh, Sealed & Ready',
    desc: 'Carefully cooked, sealed, and packed to preserve taste and freshness. Each jar is checked before it reaches you — just like it would be at home.',
  },
]

export default function HowItsMadePreview() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Our Process
          </p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
            Made With Care, Every Step
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/40 to-transparent -translate-x-1/2 z-0" />
              )}

              <div className="relative z-10 bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors">
                <span className="text-5xl font-black text-primary/20 leading-none block mb-4">
                  {step.step}
                </span>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/how-its-made"
            className="flex items-center gap-2 border border-primary text-primary font-semibold px-8 py-3.5 rounded-2xl hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            See How We Make It <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}