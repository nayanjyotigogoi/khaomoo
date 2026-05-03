'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'

const faqs = [
  { q: 'How are your pickles preserved?', a: 'We use traditional brine preservation — oil-brining with mustard oil and slow-cooking methods. No artificial preservatives are ever added.' },
  { q: 'How long do the pickles last?', a: 'Our meat pickles (Chicken, Pork, Smoked Pork) last 6 months from production date. Store in a cool, dry place away from direct sunlight.' },
  { q: 'Do you ship nationwide?', a: 'Yes! We ship all pickle products Pan India. Shipping charges for North-East: 0–500g ₹80, 500g–1kg ₹120, 1kg–1.5kg ₹160, 1.5kg–2kg ₹220. Outside Assam charges depend on distance and weight.' },
  { q: 'Is COD available?', a: 'No. We only accept prepaid orders. You can pay via UPI, card, or net banking. For queries, reach us on WhatsApp: 6001498277.' },
  { q: 'How do I place an order?', a: 'You can order directly on our website, or reach us via Call / WhatsApp on 6001498277 for bulk or custom orders.' },
  { q: 'Are your pickles gluten-free?', a: 'Our pickles are made with natural spices and mustard oil. Most are naturally gluten-free. Check individual product labels for allergen info if required.' },
  { q: 'Can I return or exchange an order?', a: "We don't accept returns on food items. If your order arrives damaged or incorrect, contact us within 48 hours on WhatsApp and we'll replace it, no questions asked." },
  { q: 'How do I track my order?', a: "Log in to your account and go to the Orders tab in your dashboard. You'll see real-time status updates for all orders." },
  { q: 'Do you do bulk or corporate orders?', a: 'Absolutely. We offer bulk pricing for orders of 50+ jars and custom gifting options for corporate clients. Reach out via WhatsApp: 6001498277 or the contact page.' },
  { q: 'How spicy is the Smoked Pork Pickle?', a: 'Our Smoked Pork Pickle is rated 5/5 and uses king chilli. It is genuinely hot. If you are new to spicy food, start with the Chicken Pickle (level 4) or try a 50g jar first.' },
]

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">FAQ</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black tracking-tight mb-4">
            Got Questions?
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-muted-foreground mb-12">
            Call / WhatsApp us anytime at{' '}
            <a href="https://wa.me/916001498277" className="text-primary font-semibold hover:underline">6001498277</a>
          </motion.p>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="border border-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition-colors"
                >
                  <span className="font-semibold text-sm pr-4">{faq.q}</span>
                  {open === i ? <Minus size={16} className="text-primary flex-shrink-0" /> : <Plus size={16} className="text-muted-foreground flex-shrink-0" />}
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
