'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, Check, Clock } from 'lucide-react'
import { type FoodItem } from '@/lib/data'
import { useCartStore } from '@/lib/store'

interface FoodCardProps {
  item: FoodItem
  compact?: boolean
}

export default function FoodCard({ item, compact = false }: FoodCardProps) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
      category: 'food',
    })
    setAdded(true)
    openCart()
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-colors"
    >
      <div className={`relative overflow-hidden ${compact ? 'h-44' : 'h-52'}`}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.trending && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
            Trending
          </span>
        )}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-foreground text-xs px-2 py-1 rounded-full">
          <Clock size={10} />
          <span>{item.prepTime}</span>
        </div>
      </div>
      <div className="p-4 space-y-1.5">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{item.category}</span>
        <h3 className="font-bold text-sm leading-snug line-clamp-1">{item.name}</h3>
        {!compact && (
          <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
        )}
        <div className="flex items-center justify-between pt-1">
          <span className="font-bold text-primary">₹{item.price}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAdd}
            className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            {added ? <Check size={14} /> : <Plus size={14} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
