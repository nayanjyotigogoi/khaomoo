'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--brand-red) 1px, transparent 1px), linear-gradient(90deg, var(--brand-red) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />

      <div className="relative z-13 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-5 border border-primary/30 rounded-full px-4 py-1.5 text-xs font-medium text-primary bg-primary/10"
        >
          {/* <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          Artisan Meat Pickles + Cloud Kitchen — Pan India Shipping */}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none text-balance"
        >
          FRESH.{' '}
          <span className="text-primary glow-brand-text">SPICY.</span>
          <br />
          UNFORGETTABLE.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed text-balance"
        >
         From handpicked cuts to slow-crafted batches, our chicken, pork and smoked pork pickles are made with care at every step — just like home, delivered Pan India.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/pickles"
            className="group flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-opacity glow-brand"
          >
            Order Pickles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/kitchen"
            className="flex items-center gap-2 border border-border text-foreground font-semibold px-8 py-4 rounded-2xl hover:border-primary hover:text-primary transition-colors"
          >
            Explore Kitchen
          </Link>
        </motion.div>

        {/* Jar visual — animated */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="relative mt-6"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-surface border-2 border-primary/20 flex items-center justify-center glow-brand"
          >
            {/* Stylized jar icon with red palette */}
            <svg viewBox="0 0 100 120" className="w-28 sm:w-36" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Lid */}
              <rect x="28" y="8" width="44" height="14" rx="5" fill="#C8281A" opacity="0.9" />
              <rect x="22" y="18" width="56" height="8" rx="3" fill="#C8281A" opacity="0.6" />
              {/* Jar body */}
              <rect x="18" y="26" width="64" height="76" rx="12" fill="#1a1a1a" stroke="#C8281A" strokeWidth="1.5" />
              {/* Oil/brine */}
              <rect x="20" y="55" width="60" height="45" rx="8" fill="#C8281A10" />
              {/* Meat chunks inside
              <ellipse cx="37" cy="72" rx="8" ry="14" fill="#8B1A0840" stroke="#C8281A" strokeWidth="1" transform="rotate(-10 37 72)" />
              <ellipse cx="58" cy="70" rx="8" ry="14" fill="#8B1A0840" stroke="#C8281A" strokeWidth="1" transform="rotate(12 58 70)" />
              <ellipse cx="48" cy="78" rx="6" ry="11" fill="#8B1A0840" stroke="#C8281A" strokeWidth="1" />
              {/* Chilli accents */}
              {/* <ellipse cx="32" cy="62" rx="2" ry="5" fill="#D9521A" opacity="0.8" transform="rotate(-20 32 62)" />
              <ellipse cx="64" cy="64" rx="2" ry="5" fill="#D9521A" opacity="0.8" transform="rotate(15 64 64)" /> */}
              {/* Label */}
              <rect x="26" y="38" width="48" height="14" rx="4" fill="#C8281A" opacity="0.15" />
              <text x="50" y="49" textAnchor="middle" fill="#C8281A" fontSize="7" fontWeight="bold" fontFamily="sans-serif">KHAO.MOO</text>
            </svg>
            <div className="absolute inset-0 rounded-full bg-primary/5 blur-2xl" />
          </motion.div>
        </motion.div>

        {/* Ordering info strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground"
        >
          <span className="flex items-center gap-1.5 border border-border rounded-full px-3 py-1">Pan India Shipping</span>
          <span className="flex items-center gap-1.5 border border-border rounded-full px-3 py-1">Prepaid Only — No COD</span>
          <a href="https://wa.me/916001498277" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 border border-primary/30 text-primary rounded-full px-3 py-1 hover:bg-primary/10 transition-colors">
            WhatsApp: 6001498277
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col items-center gap-2 mt-2"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-primary to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
