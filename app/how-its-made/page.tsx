'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'

const stages = [
  {
    number: '01',
    title: 'Handpicked Ingredients',
    body: [
      'Every batch begins with carefully selected chicken and pork, sourced fresh and handled with care. We don’t use bulk or frozen shortcuts.',
      'From spices to oils, each ingredient is chosen deliberately to ensure quality, freshness, and bold flavor in every jar.',
    ],
    detail: [
      'Fresh handpicked meat (chicken & pork)',
      'Locally sourced spices and ingredients',
      'No frozen or bulk processing',
      'Selected for freshness and quality',
    ],
  },
  {
    number: '02',
    title: 'Small Batch Preparation',
    body: [
      'Our pickles are made in small batches, not mass produced. Each step is done by hand, following traditional methods.',
      'We closely monitor every stage to maintain consistency, taste, and authenticity — just like a home kitchen.',
    ],
    detail: [
      'Prepared in small batches only',
      'Handcrafted using traditional methods',
      'No automation or factory processing',
      'Carefully monitored at every step',
    ],
  },
  {
    number: '03',
    title: 'Slow Cooking & Flavor Building',
    body: [
      'We take our time. The flavors are built slowly, allowing spices, oil, and meat to blend naturally.',
      'No artificial preservatives — the process itself ensures taste, texture, and shelf stability.',
    ],
    detail: [
      'Slow-cooked for deep flavor',
      'Balanced spice and oil infusion',
      'No artificial preservatives',
      'Natural preservation methods',
    ],
  },
  {
    number: '04',
    title: 'Checked, Packed & Delivered',
    body: [
      'Every batch is checked before packing to ensure it meets our standard — taste, texture, and quality.',
      'Packed carefully and delivered fresh, just like it would be served at home.',
    ],
    detail: [
      'Quality checked before packing',
      'Carefully sealed and packed',
      'Fresh delivery across India',
      'Made with care, every single time',
    ],
  },
]

function StageBlock({ stage }: { stage: typeof stages[0] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-5 gap-8 items-start"
    >
      <div className="md:col-span-1">
        <span className="text-7xl font-black text-primary/15 leading-none">
          {stage.number}
        </span>
      </div>

      <div className="md:col-span-4 space-y-6">
        <h2 className="text-3xl font-black tracking-tight">{stage.title}</h2>

        {stage.body.map((para, i) => (
          <p key={i} className="text-muted-foreground leading-relaxed">
            {para}
          </p>
        ))}

        <div className="grid sm:grid-cols-2 gap-3">
          {stage.detail.map((d) => (
            <div
              key={d}
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
              <span className="text-sm">{d}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function HowItsMadePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="pt-16 min-h-screen">
        {/* Header */}
        <section className="py-20 border-b border-border relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--brand-red) 1px, transparent 1px), linear-gradient(90deg, var(--brand-red) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-semibold uppercase tracking-widest text-primary mb-3"
            >
              The Craft
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl font-black tracking-tight text-balance"
            >
              How It&apos;s Made
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground mt-4 max-w-xl leading-relaxed"
            >
              Every jar of KHAO.MOO is made with care — from handpicked ingredients
              to small-batch preparation. Here’s how we do it.
            </motion.p>
          </div>
        </section>

        {/* Stages */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-24">
            {stages.map((stage) => (
              <StageBlock key={stage.number} stage={stage} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}