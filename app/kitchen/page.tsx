'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'
import FoodCard from '@/components/food-card'
import { foodItems } from '@/lib/data'

type Category = 'all' | 'thali' | 'salad' | 'rice' | 'smoked'

const tabs: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'thali', label: 'Thali' },
  { value: 'salad', label: 'Salad' },
  { value: 'rice', label: 'Rice & Noodles' },
  { value: 'smoked', label: 'Smoked' },
]

export default function KitchenPage() {
  const [category, setCategory] = useState<Category>('all')

  const filtered = category === 'all' ? foodItems : foodItems.filter((f) => f.category === category)

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-16 min-h-screen">
        {/* Header */}
        <div className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Cloud Kitchen</p>
            <h1 className="text-5xl font-black tracking-tight">The Menu</h1>
            <p className="text-muted-foreground mt-2">Fresh, bold, cloud-kitchen food — delivered fast.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto horizontal-scroll pb-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setCategory(tab.value)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  category === tab.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-24 text-center text-muted-foreground">
              No items in this category yet.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
