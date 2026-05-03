'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'
import PickleCard from '@/components/pickle-card'
import { pickles } from '@/lib/data'
import { SlidersHorizontal, X } from 'lucide-react'

const spiceLevels = [1, 2, 3, 4, 5]
const fixedPickles = pickles.filter((p) => !p.isCustomWeight)
const customPickles = pickles.filter((p) => p.isCustomWeight)
const types = Array.from(new Set(fixedPickles.map((p) => p.type)))

export default function PicklesPage() {
  const [selectedSpice, setSelectedSpice] = useState<number[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const toggle = <T,>(arr: T[], val: T) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]

  const filtered = fixedPickles.filter((p) => {
    if (selectedSpice.length && !selectedSpice.includes(p.spiceLevel)) return false
    if (selectedTypes.length && !selectedTypes.includes(p.type)) return false
    return true
  })

  const hasFilters = selectedSpice.length || selectedTypes.length

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-16 min-h-screen">
        {/* Header */}
        <div className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Shop</p>
            <h1 className="text-5xl font-black tracking-tight">All Pickles</h1>
            <p className="text-muted-foreground mt-2">Handcrafted. Brined. Delivered.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex gap-8">
          {/* Sidebar — desktop */}
          <aside className="hidden lg:block w-56 flex-shrink-0 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Spice Level</p>
              <div className="space-y-2">
                {spiceLevels.map((level) => (
                  <label key={level} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSpice.includes(level)}
                      onChange={() => setSelectedSpice(toggle(selectedSpice, level))}
                      className="hidden"
                    />
                    <div className={`h-4 w-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${selectedSpice.includes(level) ? 'bg-primary border-primary' : 'border-border'}`}>
                      {selectedSpice.includes(level) && <div className="h-2 w-2 rounded-sm bg-primary-foreground" />}
                    </div>
                    <span className="text-sm">{'🌶'.repeat(level)}</span>
                    <span className="text-sm text-muted-foreground">{['Mild', 'Med-Mild', 'Medium', 'Hot', 'Extreme'][level - 1]}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Type</p>
              <div className="space-y-2">
                {types.map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => setSelectedTypes(toggle(selectedTypes, type))}
                      className="hidden"
                    />
                    <div className={`h-4 w-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${selectedTypes.includes(type) ? 'bg-primary border-primary' : 'border-border'}`}>
                      {selectedTypes.includes(type) && <div className="h-2 w-2 rounded-sm bg-primary-foreground" />}
                    </div>
                    <span className="text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            {hasFilters ? (
              <button
                onClick={() => { setSelectedSpice([]); setSelectedTypes([]) }}
                className="flex items-center gap-1.5 text-xs text-destructive hover:underline"
              >
                <X size={12} /> Clear filters
              </button>
            ) : null}
          </aside>

          {/* Mobile filter toggle */}
          <div className="lg:hidden w-full">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 border border-border rounded-xl px-4 py-2 text-sm mb-6 hover:border-primary transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters {hasFilters ? `(${(selectedSpice.length + selectedTypes.length)})` : ''}
            </button>
          </div>

          {/* Products */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">{filtered.length} products</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((pickle, i) => (
                <motion.div
                  key={pickle.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <PickleCard pickle={pickle} />
                </motion.div>
              ))}
            </div>

            {/* Custom Weight Section */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Flexible Ordering</p>
                <h2 className="text-2xl font-black tracking-tight">Custom Weight</h2>
                <p className="text-muted-foreground text-sm mt-1">Order exactly how much you need. Enter any weight between 50g and 2000g in multiples of 10g.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {customPickles.map((pickle, i) => (
                  <motion.div
                    key={pickle.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <PickleCard pickle={pickle} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
