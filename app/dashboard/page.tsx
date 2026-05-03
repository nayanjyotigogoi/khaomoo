'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, MapPin, Package, MapPinned, Heart, CheckCircle, Truck, Clock, ChefHat, Edit2, Plus, Trash2 } from 'lucide-react'
import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'
import Image from 'next/image'
import { pickles, foodItems } from '@/lib/data'

type Tab = 'profile' | 'addresses' | 'orders' | 'tracking' | 'wishlist'

const mockOrders = [
  { id: 'BC231089', items: ['Ghost Pepper Mango (Med)', 'Pork Thali ×1'], total: 498, status: 'Delivered', date: '2 May 2025' },
  { id: 'BC231012', items: ['Classic Lime Pickle (Lg)', 'Chicken Fried Rice'], total: 558, status: 'Out for Delivery', date: '3 May 2025' },
  { id: 'BC230987', items: ['Smoked Garlic Pickle (Med)'], total: 269, status: 'Preparing', date: '3 May 2025' },
]

const savedItems = [pickles[0], pickles[2], foodItems[4]]

const trackingSteps = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered']

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>('profile')
  const [profile, setProfile] = useState({ name: 'Arjun Mehta', phone: '+91 98765 43210', email: 'arjun@example.com' })
  const [editing, setEditing] = useState(false)
  const [addresses, setAddresses] = useState([
    { id: 'a1', label: 'Home', full: '12A, Green Park, New Delhi 110016', isDefault: true },
    { id: 'a2', label: 'Office', full: '7th Floor, Cyber Hub, Gurugram 122002', isDefault: false },
  ])

  const tabs: { value: Tab; label: string; icon: React.ReactNode }[] = [
    { value: 'profile', label: 'Profile', icon: <User size={16} /> },
    { value: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
    { value: 'orders', label: 'Orders', icon: <Package size={16} /> },
    { value: 'tracking', label: 'Tracking', icon: <MapPinned size={16} /> },
    { value: 'wishlist', label: 'Saved', icon: <Heart size={16} /> },
  ]

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Account</p>
            <h1 className="text-4xl font-black tracking-tight">My Dashboard</h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar tabs */}
            <aside className="lg:w-56 flex-shrink-0">
              <nav className="flex lg:flex-col gap-2">
                {tabs.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTab(t.value)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors w-full text-left ${
                      tab === t.value
                        ? 'bg-primary/10 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.div key={tab} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>

                {/* Profile */}
                {tab === 'profile' && (
                  <div className="bg-card border border-border rounded-2xl p-6 max-w-md">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-bold text-lg">Profile Info</h2>
                      <button onClick={() => setEditing(!editing)} className="flex items-center gap-1.5 text-sm text-primary hover:underline">
                        <Edit2 size={13} /> {editing ? 'Cancel' : 'Edit'}
                      </button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: 'Name', key: 'name' },
                        { label: 'Phone', key: 'phone' },
                        { label: 'Email', key: 'email' },
                      ].map((f) => (
                        <div key={f.key}>
                          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">{f.label}</label>
                          {editing ? (
                            <input
                              value={profile[f.key as keyof typeof profile]}
                              onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })}
                              className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:border-primary outline-none"
                            />
                          ) : (
                            <p className="text-sm">{profile[f.key as keyof typeof profile]}</p>
                          )}
                        </div>
                      ))}
                      {editing && (
                        <button onClick={() => setEditing(false)} className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:opacity-90 mt-2">
                          Save Changes
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Addresses */}
                {tab === 'addresses' && (
                  <div className="space-y-4 max-w-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="font-bold text-lg">Saved Addresses</h2>
                      <button className="flex items-center gap-1.5 text-sm text-primary border border-primary/30 rounded-xl px-3 py-1.5 hover:bg-primary/10 transition-colors">
                        <Plus size={13} /> Add New
                      </button>
                    </div>
                    {addresses.map((addr) => (
                      <div key={addr.id} className="bg-card border border-border rounded-2xl p-5 flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-bold">{addr.label}</span>
                            {addr.isDefault && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">Default</span>}
                          </div>
                          <p className="text-sm text-muted-foreground">{addr.full}</p>
                          {!addr.isDefault && (
                            <button
                              onClick={() => setAddresses(addresses.map((a) => ({ ...a, isDefault: a.id === addr.id })))}
                              className="text-xs text-primary mt-2 hover:underline"
                            >
                              Set as default
                            </button>
                          )}
                        </div>
                        <button
                          onClick={() => setAddresses(addresses.filter((a) => a.id !== addr.id))}
                          className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Orders */}
                {tab === 'orders' && (
                  <div className="space-y-4">
                    <h2 className="font-bold text-lg mb-2">Order History</h2>
                    {mockOrders.map((order) => (
                      <div key={order.id} className="bg-card border border-border rounded-2xl p-5">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <p className="font-bold text-sm">Order #{order.id}</p>
                            <p className="text-xs text-muted-foreground">{order.date}</p>
                          </div>
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                            order.status === 'Delivered' ? 'bg-primary/10 text-primary' :
                            order.status === 'Out for Delivery' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {order.items.map((item) => (
                            <p key={item} className="text-sm text-muted-foreground">{item}</p>
                          ))}
                        </div>
                        <p className="text-sm font-bold text-primary mt-3">Total: ₹{order.total.toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tracking */}
                {tab === 'tracking' && (
                  <div className="max-w-md">
                    <h2 className="font-bold text-lg mb-6">Order Tracking</h2>
                    <div className="bg-card border border-border rounded-2xl p-6">
                      <p className="text-sm font-bold mb-1">Order #BC231012</p>
                      <p className="text-xs text-muted-foreground mb-6">Est. delivery: Today by 7:00 PM</p>
                      <div className="space-y-4">
                        {trackingSteps.map((step, i) => {
                          const done = i <= 1
                          const active = i === 1
                          return (
                            <div key={step} className="flex items-center gap-4">
                              <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-primary' : 'border-2 border-border'}`}>
                                {done ? (
                                  <CheckCircle size={14} className="text-primary-foreground" />
                                ) : i === 2 ? (
                                  <Truck size={14} className="text-muted-foreground" />
                                ) : i === 3 ? (
                                  <CheckCircle size={14} className="text-muted-foreground" />
                                ) : (
                                  <Clock size={14} className="text-muted-foreground" />
                                )}
                              </div>
                              <div className="flex-1">
                                <p className={`text-sm font-semibold ${done ? 'text-foreground' : 'text-muted-foreground'}`}>{step}</p>
                                {active && <p className="text-xs text-primary">In progress</p>}
                              </div>
                              {active && (
                                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Wishlist */}
                {tab === 'wishlist' && (
                  <div>
                    <h2 className="font-bold text-lg mb-6">Saved Items</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {savedItems.map((item) => (
                        <div key={item.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors">
                          <div className="relative h-44">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="p-4">
                            <p className="font-bold text-sm">{item.name}</p>
                            <p className="text-primary font-bold mt-1">
                              ₹{'price' in item && typeof item.price === 'object' ? (item.price as any).medium : (item as any).price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
