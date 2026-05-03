export type Pickle = {
  id: string
  name: string
  description: string
  spiceLevel: 1 | 2 | 3 | 4 | 5
  price: { small: number; medium: number; large: number }
  weight: { small: string; medium: string; large: string }
  image: string
  ingredients: string[]
  shelfLife: string
  type: string
  trending?: boolean
  isCustomWeight?: boolean   // true for the "Custom Weight" variant cards
  basePricePer100g?: number  // used for dynamic pricing on custom weight items
  parentId?: string          // links custom weight card back to the base pickle
}

export type FoodItem = {
  id: string
  name: string
  description: string
  category: 'thali' | 'salad' | 'rice' | 'smoked'
  price: number
  prepTime: string
  image: string
  trending?: boolean
}

// --- Fixed-weight pickles ---
const chickenPickle: Pickle = {
  id: 'p1',
  name: 'Chicken Pickle',
  description: 'Tender chicken pieces slow-cooked in fiery red chilli oil with garlic, ginger and aromatic northeast spices.',
  spiceLevel: 4,
  price: { small: 85, medium: 160, large: 320 },
  weight: { small: '50g', medium: '100g', large: '250g' },
  image: '/images/pickles/chicken-pickle.png',
  ingredients: ['Chicken', 'King Chilli', 'Garlic', 'Ginger', 'Mustard Oil', 'Salt', 'Turmeric'],
  shelfLife: '2 months',
  type: 'Chicken',
  trending: true,
  basePricePer100g: 160,
}

const porkPickle: Pickle = {
  id: 'p2',
  name: 'Pork Pickle',
  description: 'Bold spiced pork in seasoned chilli oil. A northeast India specialty — rich, deep and utterly addictive.',
  spiceLevel: 4,
  price: { small: 105, medium: 190, large: 400 },
  weight: { small: '50g', medium: '100g', large: '250g' },
  image: '/images/pickles/pork-pickle-new.png',
  ingredients: ['Pork', 'King Chilli', 'Ginger', 'Garlic', 'Mustard Oil', 'Salt', 'Coriander'],
  shelfLife: '6 months',
  type: 'Pork',
  trending: true,
  basePricePer100g: 190,
}

const smokedPorkPickle: Pickle = {
  id: 'p3',
  name: 'Smoked Pork Pickle',
  description: 'Slow-smoked pork with a deep mahogany char, packed in spiced oil. Smoky, fiery and unforgettable.',
  spiceLevel: 5,
  price: { small: 125, medium: 220, large: 460 },
  weight: { small: '50g', medium: '100g', large: '250g' },
  image: '/images/pickles/smoked-pork-pickle.png',
  ingredients: ['Smoked Pork', 'King Chilli', 'Smoked Paprika', 'Garlic', 'Mustard Oil', 'Salt', 'Black Pepper'],
  shelfLife: '6 months',
  type: 'Smoked',
  // trending: true,
  basePricePer100g: 220,
}

// --- Custom-weight variants ---
const chickenPickleCustom: Pickle = {
  ...chickenPickle,
  id: 'p1-custom',
  name: 'Custom Weight – Chicken Pickle',
  description: 'Order any quantity between 50g and 2000g. Price calculated per gram from the 100g base rate.',
  isCustomWeight: true,
  parentId: 'p1',
  trending: false,
}

const porkPickleCustom: Pickle = {
  ...porkPickle,
  id: 'p2-custom',
  name: 'Custom Weight – Pork Pickle',
  description: 'Order any quantity between 50g and 2000g. Price calculated per gram from the 100g base rate.',
  isCustomWeight: true,
  parentId: 'p2',
  trending: false,
}

const smokedPorkPickleCustom: Pickle = {
  ...smokedPorkPickle,
  id: 'p3-custom',
  name: 'Custom Weight – Smoked Pork Pickle',
  description: 'Order any quantity between 50g and 2000g. Price calculated per gram from the 100g base rate.',
  isCustomWeight: true,
  parentId: 'p3',
  trending: false,
}

export const pickles: Pickle[] = [
  chickenPickle,
  porkPickle,
  smokedPorkPickle,
  chickenPickleCustom,
  porkPickleCustom,
  smokedPorkPickleCustom,
]

export const foodItems: FoodItem[] = [
  {
    id: 'f1',
    name: 'Pork Thali',
    description: 'Slow-cooked pork curry with rice, dal, veggies, and pickle.',
    category: 'thali',
    price: 249,
    prepTime: '25 min',
    image: '/images/food/pork-thali.jpg',
    trending: true,
  },
  {
    id: 'f2',
    name: 'Chicken Thali',
    description: 'Spiced chicken gravy with fluffy rice, dal tadka, and sides.',
    category: 'thali',
    price: 229,
    prepTime: '20 min',
    image: '/images/food/chicken-thali.jpg',
    trending: true,
  },
  {
    id: 'f3',
    name: 'Pork Salad',
    description: 'Shredded smoked pork tossed with fresh herbs and a tangy dressing.',
    category: 'salad',
    price: 179,
    prepTime: '10 min',
    image: '/images/food/pork-salad.jpg',
  },
  {
    id: 'f4',
    name: 'Chicken Salad',
    description: 'Grilled chicken strips on a crisp bed of seasonal greens.',
    category: 'salad',
    price: 169,
    prepTime: '10 min',
    image: '/images/food/chicken-salad.jpg',
  },
  {
    id: 'f5',
    name: 'Smoked Pork',
    description: 'Slow-smoked pork shoulder with house-spiced glaze.',
    category: 'smoked',
    price: 299,
    prepTime: '30 min',
    image: '/images/food/smoked-pork.jpg',
    trending: true,
  },
  {
    id: 'f6',
    name: 'Pork Fried Rice',
    description: 'Wok-tossed rice with tender pork, eggs, and spring onions.',
    category: 'rice',
    price: 199,
    prepTime: '15 min',
    image: '/images/food/pork-fried-rice.jpg',
  },
  {
    id: 'f7',
    name: 'Chicken Fried Rice',
    description: 'Classic fried rice with marinated chicken and aromatics.',
    category: 'rice',
    price: 189,
    prepTime: '15 min',
    image: '/images/food/chicken-fried-rice.jpg',
  },
  {
    id: 'f8',
    name: 'Pork Noodles',
    description: 'Springy noodles stir-fried with pork mince and bold sauces.',
    category: 'rice',
    price: 199,
    prepTime: '15 min',
    image: '/images/food/pork-noodles.jpg',
  },
]

export const reviews = [
  {
    id: 'r1',
    name: 'Arjun Mehta',
    rating: 5,
    text: 'The Smoked Pork Pickle is absolutely unreal. I put it on everything. Ordering my 4th jar!',
    location: 'Mumbai',
  },
  {
    id: 'r2',
    name: 'Priya Sharma',
    rating: 5,
    text: "Finally a cloud kitchen that takes food seriously. The Pork Thali is the best I've had outside my grandmother's kitchen.",
    location: 'Delhi',
  },
  {
    id: 'r3',
    name: 'Rohan Das',
    rating: 4,
    text: 'Chicken Pickle is elite. Packaging is premium and delivery was fast. Solid brand.',
    location: 'Bangalore',
  },
  {
    id: 'r4',
    name: 'Meena Nair',
    rating: 5,
    text: 'Ordered the Pork Pickle as a gift and my whole family finished it in 2 days. Will definitely reorder.',
    location: 'Kochi',
  },
]

export const liveUpdates = [
  { id: 'u1', text: 'Fresh batch of Smoked Pork Pickle now ready', time: '2 hours ago', type: 'pickle' },
  { id: 'u2', text: 'Pork Thali available now — limited quantity', time: '30 min ago', type: 'food' },
  { id: 'u3', text: 'New: Smoked Pork added to the kitchen menu', time: '1 day ago', type: 'new' },
  { id: 'u4', text: 'Chicken Pickle back in stock (250g jars)', time: '3 hours ago', type: 'pickle' },
]

export const shippingRates = [
  { weight: '0 – 500g', rate: 80 },
  { weight: '500g – 1kg', rate: 120 },
  { weight: '1kg – 1.5kg', rate: 160 },
  { weight: '1.5kg – 2kg', rate: 220 },
]

export const bestSellers = [
  { ...chickenPickle, productType: 'pickle' as const },
  { ...foodItems[0], productType: 'food' as const },
  { ...smokedPorkPickle, productType: 'pickle' as const },
  { ...foodItems[4], productType: 'food' as const },
  { ...porkPickle, productType: 'pickle' as const },
  { ...foodItems[1], productType: 'food' as const },
]
