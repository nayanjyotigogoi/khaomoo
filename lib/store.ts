import { create } from 'zustand'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  category: 'pickle' | 'food'
  customWeight?: number  // grams — set only for custom-weight cart entries
}

type CartStore = {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: CartItem) => void
  removeItem: (id: string, size?: string) => void
  updateQuantity: (id: string, qty: number, size?: string) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (item) =>
    set((state) => {
      const key = item.id + (item.size || '') + (item.customWeight ?? '')
      const existing = state.items.find(
        (i) => i.id + (i.size || '') + (i.customWeight ?? '') === key
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id + (i.size || '') + (i.customWeight ?? '') === key
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        }
      }
      return { items: [...state.items, item] }
    }),
  removeItem: (id, size) =>
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.id === id && (i.size || '') === (size || ''))
      ),
    })),
  updateQuantity: (id, qty, size) =>
    set((state) => ({
      items: state.items
        .map((i) =>
          i.id === id && (i.size || '') === (size || '')
            ? { ...i, quantity: qty }
            : i
        )
        .filter((i) => i.quantity > 0),
    })),
  clearCart: () => set({ items: [] }),
  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  total: () =>
    get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  itemCount: () =>
    get().items.reduce((sum, i) => sum + i.quantity, 0),
}))
