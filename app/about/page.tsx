'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'

const milestones = [
  {
    year: '2023',
    title: 'Where It All Started',
    desc: 'It began in a home kitchen — experimenting with spices, oil, and handpicked meat. One jar turned into something we couldn’t stop making.',
    image: '/images/journey/chiken.png',
  },
  {
    year: '2024',
    title: 'Sharing With People',
    desc: 'We started sharing small batches with friends and family. Every response pushed us to keep going — slowly, carefully, and honestly.',
    image: '/images/journey/share.png',
  },
  {
    year: '2025',
    title: 'Kitchen Comes Alive',
    desc: 'KHAO.MOO grew into a cloud kitchen — serving food made with the same care, designed to pair with our pickles.',
    image: '/images/journey/kitchen.PNG',
  },
  {
    year: '2026',
    title: 'Growing, Still Homegrown',
    desc: 'Now reaching more homes across India — but still made the same way: handpicked, small batch, and closely monitored.',
    image: '/images/journey/growth.png',
  },
]

export default function AboutPage() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="pt-16 min-h-screen">
        {/* Hero */}
        <section className="relative py-24 border-b border-border overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--brand-red) 1px, transparent 1px), linear-gradient(90deg, var(--brand-red) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-semibold uppercase tracking-widest text-primary mb-3"
            >
              Our Story
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl font-black tracking-tight text-balance mb-6"
            >
              Made at Home.<br />Shared with Care.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed text-balance"
            >
              KHAO.MOO started in a home kitchen — with a simple idea: make pickles the right way. Handpicked ingredients, small batches, and careful attention at every step.
            </motion.p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                What We Believe
              </p>
              <h2 className="text-4xl font-black tracking-tight mb-6">
                Real Food, Made Honestly
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We don’t mass produce. Every batch is made in small quantities, where each step is closely monitored — from sourcing to cooking to packing.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our cloud kitchen follows the same approach — fresh food, made with care, served like it would be at home.
              </p>
            </div>

            {/* People / Work Images */}
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/journey/1.png" className="rounded-2xl object-cover h-40 w-full" />
              <img src="/images/journey/8.png" className="rounded-2xl object-cover h-40 w-full" />
              <img src="/images/journey/7.png" className="rounded-2xl object-cover h-40 w-full" />
              <img src="/images/journey/3.png" className="rounded-2xl object-cover h-40 w-full" />
            </div>
          </div>
        </section>

        {/* Timeline with Images */}
        <section ref={ref} className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Our Journey
            </p>
            <h2 className="text-4xl font-black tracking-tight mb-12">
              Growing, One Batch at a Time
            </h2>

            <div className="space-y-16">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12 }}
                  className="grid md:grid-cols-2 gap-8 items-center"
                >
                  {/* Image */}
                  <div className="w-full h-64 rounded-2xl overflow-hidden">
                    <img
                      src={m.image}
                      className="w-full h-full object-cover"
                      alt={m.title}
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <div className="text-3xl font-black text-primary/30 mb-2">
                      {m.year}
                    </div>
                    <h3 className="font-bold text-xl mb-3">{m.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}