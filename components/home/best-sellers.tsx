'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Plus, Check, Clock } from 'lucide-react'
import { bestSellers } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import SpiceLevel from '@/components/spice-level'

export default function BestSellers() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set())
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const prev = () => setCurrent((c) => (c - 1 + bestSellers.length) % bestSellers.length)
  const next = () => setCurrent((c) => (c + 1) % bestSellers.length)

  const handleAdd = (item: typeof bestSellers[0]) => {
    const price = item.productType === 'pickle'
      ? (item as any).price.medium
      : (item as any).price
    addItem({
      id: item.id,
      name: item.name,
      price,
      quantity: 1,
      image: item.image,
      size: item.productType === 'pickle' ? 'medium' : undefined,
      category: item.productType,
    })
    setAddedIds((s) => new Set(s).add(item.id))
    openCart()
    setTimeout(() => setAddedIds((s) => { const n = new Set(s); n.delete(item.id); return n }), 2000)
  }

  const visible = [-1, 0, 1].map((offset) => {
    const idx = (current + offset + bestSellers.length) % bestSellers.length
    return { item: bestSellers[idx], offset }
  })

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Best Sellers</p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight">The Crowd Favourites</h2>
        </motion.div>

        <div className="relative flex items-center justify-center gap-4">
          <button onClick={prev} className="absolute left-0 z-10 h-10 w-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-4 overflow-hidden w-full max-w-3xl px-14">
            {visible.map(({ item, offset }) => (
              <motion.div
                key={item.id + offset}
                initial={false}
                animate={{ scale: offset === 0 ? 1 : 0.88, opacity: offset === 0 ? 1 : 0.45 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                className={`relative bg-card rounded-2xl overflow-hidden border flex-shrink-0 ${offset === 0 ? 'border-primary/50' : 'border-border'} w-full sm:w-72`}
              >
                <div className="relative h-52">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                    Trending
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold">{item.name}</h3>
                  {'spiceLevel' in item && (
                    <SpiceLevel level={(item as any).spiceLevel} showLabel className="mt-1" />
                  )}
                  {'prepTime' in item && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <Clock size={11} /> {(item as any).prepTime}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-primary">
                      ₹{item.productType === 'pickle' ? (item as any).price.medium : (item as any).price}
                    </span>
                    <button
                      onClick={() => handleAdd(item)}
                      className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90"
                    >
                      {addedIds.has(item.id) ? <Check size={14} /> : <Plus size={14} />}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button onClick={next} className="absolute right-0 z-10 h-10 w-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {bestSellers.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${i === current ? 'w-8 bg-primary' : 'w-1.5 bg-border'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
