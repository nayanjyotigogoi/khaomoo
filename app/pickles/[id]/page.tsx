'use client'

import { useState } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { Minus, Plus, ShoppingCart, Check, ChevronLeft, Phone, Truck } from 'lucide-react'
import Link from 'next/link'
import { pickles, shippingRates } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'
import SpiceLevel from '@/components/spice-level'

type Size = 'small' | 'medium' | 'large'

const sizeLabels: Record<Size, string> = {
  small: '50g',
  medium: '100g',
  large: '250g',
}

export default function PickleDetailPage({ params }: { params: { id: string } }) {
  const pickle = pickles.find((p) => p.id === params.id)
  if (!pickle) notFound()

  const [size, setSize] = useState<Size>('medium')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const price = pickle.price[size]

  const handleAdd = () => {
    addItem({
      id: pickle.id,
      name: pickle.name,
      price,
      quantity: qty,
      image: pickle.image,
      size: sizeLabels[size],
      category: 'pickle',
    })
    setAdded(true)
    openCart()
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <Link href="/pickles" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ChevronLeft size={14} /> Back to Pickles
          </Link>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-card border border-border"
            >
              <Image src={pickle.image} alt={pickle.name} fill className="object-cover" />
              {pickle.trending && (
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  Trending
                </span>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">{pickle.type} Pickle</p>
                <h1 className="text-4xl font-black tracking-tight">{pickle.name}</h1>
                <SpiceLevel level={pickle.spiceLevel} showLabel className="mt-3" />
              </div>

              <p className="text-muted-foreground leading-relaxed">{pickle.description}</p>

              {/* Size / weight selector */}
              <div>
                <p className="text-sm font-semibold mb-3">Select Size</p>
                <div className="flex gap-3">
                  {(['small', 'medium', 'large'] as Size[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all ${
                        size === s
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border text-muted-foreground hover:border-primary/40'
                      }`}
                    >
                      <span className="block font-bold">{sizeLabels[s]}</span>
                      <span className="block text-xs mt-0.5">₹{pickle.price[s]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty + price */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 border border-border rounded-2xl px-4 py-2">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-muted-foreground hover:text-foreground transition-colors">
                    <Minus size={16} />
                  </button>
                  <span className="text-lg font-bold w-6 text-center">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-3xl font-black text-primary">₹{(price * qty).toLocaleString('en-IN')}</span>
              </div>

              <button
                onClick={handleAdd}
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity glow-brand"
              >
                {added ? (
                  <><Check size={18} /> Added to Cart</>
                ) : (
                  <><ShoppingCart size={18} /> Add to Cart</>
                )}
              </button>

              {/* Ordering info */}
              <div className="bg-secondary rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Phone size={14} className="text-primary flex-shrink-0" />
                  <a href="https://wa.me/916001498277" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline">
                    Call / WhatsApp: 6001498277
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck size={14} className="text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Pan India Shipping — Prepaid Only (No COD)</span>
                </div>
                {/* Shipping rates */}
                <div className="pt-2 border-t border-border">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Shipping (North-East)</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {shippingRates.map((r) => (
                      <div key={r.weight} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{r.weight}</span>
                        <span className="font-semibold">₹{r.rate}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">Outside Assam: charges vary by distance + weight.</p>
                </div>
              </div>

              {/* Details */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Ingredients</p>
                  <div className="flex flex-wrap gap-1.5">
                    {pickle.ingredients.map((ing) => (
                      <span key={ing} className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded-full">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Shelf Life</p>
                  <p className="text-sm">{pickle.shelfLife}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
