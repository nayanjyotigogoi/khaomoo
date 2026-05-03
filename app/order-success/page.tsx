'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Package } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function OrderSuccessPage() {
  const orderId = `BC${Date.now().toString().slice(-6)}`

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="h-24 w-24 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-8 glow-neon"
          >
            <CheckCircle size={48} className="text-primary" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-black tracking-tight mb-4"
          >
            Order Placed!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground mb-2"
          >
            Your order has been confirmed and is being prepared.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-sm text-primary font-bold mb-10"
          >
            Order ID: #{orderId}
          </motion.p>

          {/* Status steps */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-2xl p-6 mb-8 text-left"
          >
            <p className="font-semibold mb-4 flex items-center gap-2"><Package size={16} className="text-primary" /> Order Status</p>
            {[
              { label: 'Order Placed', done: true },
              { label: 'Preparing', done: false },
              { label: 'Out for Delivery', done: false },
              { label: 'Delivered', done: false },
            ].map((s, i) => (
              <div key={s.label} className="flex items-center gap-3 mb-3 last:mb-0">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${s.done ? 'bg-primary' : 'border border-border'}`}>
                  {s.done && <CheckCircle size={12} className="text-primary-foreground" />}
                </div>
                <span className={`text-sm ${s.done ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
                {i === 0 && <span className="ml-auto text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Current</span>}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link href="/dashboard?tab=orders" className="flex-1 bg-primary text-primary-foreground font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90">
              Track Order <ArrowRight size={14} />
            </Link>
            <Link href="/" className="flex-1 border border-border font-semibold py-3.5 rounded-xl flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
