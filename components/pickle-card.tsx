'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Check, Ruler } from 'lucide-react'
import { type Pickle } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import SpiceLevel from './spice-level'

interface PickleCardProps {
  pickle: Pickle
  compact?: boolean
}

const MIN_G = 50
const MAX_G = 2000
const STEP_G = 10

export default function PickleCard({ pickle, compact = false }: PickleCardProps) {
  const [added, setAdded] = useState(false)
  const [customGrams, setCustomGrams] = useState<string>('')
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const isCustom = !!pickle.isCustomWeight
  const pricePerGram = (pickle.basePricePer100g ?? pickle.price.medium) / 100
  const parsedGrams = parseInt(customGrams, 10)
  const gramsValid =
    !isNaN(parsedGrams) &&
    parsedGrams >= MIN_G &&
    parsedGrams <= MAX_G &&
    parsedGrams % STEP_G === 0
  const calculatedPrice = gramsValid ? Math.round(parsedGrams * pricePerGram) : 0

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isCustom) {
      if (!gramsValid) return
      addItem({
        id: pickle.id,
        name: pickle.name,
        price: calculatedPrice,
        quantity: 1,
        image: pickle.image,
        size: `${parsedGrams}g`,
        category: 'pickle',
        customWeight: parsedGrams,
      })
    } else {
      addItem({
        id: pickle.id,
        name: pickle.name,
        price: pickle.price.medium,
        quantity: 1,
        image: pickle.image,
        size: '100g',
        category: 'pickle',
      })
    }
    setAdded(true)
    openCart()
    setTimeout(() => setAdded(false), 2000)
  }

  const cardContent = (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-colors h-full flex flex-col"
    >
      <div className={cn('relative overflow-hidden flex-shrink-0', compact ? 'h-44' : 'h-56')}>
        <Image
          src={pickle.image}
          alt={pickle.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {pickle.trending && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
            Trending
          </span>
        )}
        {isCustom && (
          <span className="absolute top-3 left-3 bg-secondary text-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full flex items-center gap-1">
            <Ruler size={10} /> Custom
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <SpiceLevel level={pickle.spiceLevel} showLabel />
        <h3 className="font-bold text-sm leading-snug line-clamp-2">{pickle.name}</h3>
        {!compact && (
          <p className="text-xs text-muted-foreground line-clamp-2">{pickle.description}</p>
        )}

        {isCustom ? (
          /* Custom weight input section */
          <div className="mt-auto pt-2 space-y-2" onClick={(e) => e.preventDefault()}>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={MIN_G}
                max={MAX_G}
                step={STEP_G}
                value={customGrams}
                onChange={(e) => setCustomGrams(e.target.value)}
                placeholder="Enter grams"
                className={cn(
                  'flex-1 min-w-0 bg-background border rounded-xl px-3 py-2 text-sm outline-none transition-colors',
                  customGrams === ''
                    ? 'border-border'
                    : gramsValid
                    ? 'border-primary'
                    : 'border-destructive'
                )}
              />
              <span className="text-xs text-muted-foreground flex-shrink-0">g</span>
            </div>
            {customGrams !== '' && !gramsValid && (
              <p className="text-[10px] text-destructive">
                {parsedGrams < MIN_G
                  ? `Min ${MIN_G}g`
                  : parsedGrams > MAX_G
                  ? `Max ${MAX_G}g`
                  : `Must be a multiple of ${STEP_G}g`}
              </p>
            )}
            <div className="flex items-center justify-between">
              <span className="font-bold text-primary text-sm">
                {gramsValid ? `₹${calculatedPrice}` : '—'}
              </span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleAdd}
                disabled={!gramsValid}
                className={cn(
                  'h-8 px-3 rounded-full text-xs font-bold flex items-center gap-1 transition-all',
                  gramsValid
                    ? 'bg-primary text-primary-foreground hover:opacity-90'
                    : 'bg-secondary text-muted-foreground cursor-not-allowed'
                )}
              >
                {added ? <Check size={12} /> : <Plus size={12} />}
                {added ? 'Added' : 'Add'}
              </motion.button>
            </div>
          </div>
        ) : (
          /* Fixed weight — quick add */
          <div className="flex items-center justify-between pt-1 mt-auto">
            <span className="font-bold text-primary">
              ₹{pickle.price.medium}
              <span className="text-muted-foreground text-xs font-normal"> /100g</span>
            </span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              {added ? <Check size={14} /> : <Plus size={14} />}
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  )

  if (isCustom) {
    // Custom weight cards are not linkable — interaction is inline
    return cardContent
  }

  return <Link href={`/pickles/${pickle.id}`} className="block h-full">{cardContent}</Link>
}

function cn(...classes: (string | undefined | boolean | null)[]) {
  return classes.filter(Boolean).join(' ')
}
