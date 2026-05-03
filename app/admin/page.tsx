'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { ShoppingBag, TrendingUp, Package, Bell, Plus, Pencil, Trash2 } from 'lucide-react'
import Navbar from '@/components/navbar'

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

type Tab = 'orders' | 'products' | 'content' | 'analytics' | 'notifications'

const mockOrders = [
  { id: 'BC231089', customer: 'Arjun Mehta', items: 'Ghost Pepper Mango (Med), Pork Thali', status: 'Delivered', time: '10:22 AM' },
  { id: 'BC231012', customer: 'Priya Sharma', items: 'Classic Lime Pickle (Lg), Chicken Fried Rice', status: 'Out for Delivery', time: '11:05 AM' },
  { id: 'BC230987', customer: 'Rohan Das', items: 'Smoked Garlic Pickle (Med)', status: 'Preparing', time: '11:38 AM' },
  { id: 'BC230955', customer: 'Meena Nair', items: 'Pork Pickle (Lg), Smoked Pork', status: 'Order Placed', time: '12:01 PM' },
]

const mockProducts = [
  { id: 'p1', name: 'Chicken Pickle', category: 'pickle', price: '₹85/₹160/₹320', basePricePer100g: 160, customWeightEnabled: true },
  { id: 'p2', name: 'Pork Pickle', category: 'pickle', price: '₹105/₹190/₹400', basePricePer100g: 190, customWeightEnabled: true },
  { id: 'p3', name: 'Smoked Pork Pickle', category: 'pickle', price: '₹125/₹220/₹460', basePricePer100g: 220, customWeightEnabled: true },
  { id: 'f1', name: 'Pork Thali', category: 'food', price: '₹249', basePricePer100g: null, customWeightEnabled: false },
  { id: 'f2', name: 'Chicken Thali', category: 'food', price: '₹229', basePricePer100g: null, customWeightEnabled: false },
]

const revenueData = [
  { day: 'Mon', revenue: 4200 }, { day: 'Tue', revenue: 5800 }, { day: 'Wed', revenue: 3900 },
  { day: 'Thu', revenue: 7200 }, { day: 'Fri', revenue: 8400 }, { day: 'Sat', revenue: 11200 }, { day: 'Sun', revenue: 9600 },
]

const topItems = [
  { name: 'Ghost Pepper Mango', sales: 48 },
  { name: 'Pork Thali', sales: 36 },
  { name: 'Smoked Garlic Pickle', sales: 29 },
  { name: 'Pork Pickle', sales: 24 },
  { name: 'Smoked Pork', sales: 19 },
]

const statusColors: Record<string, string> = {
  'Delivered': 'bg-primary/10 text-primary',
  'Out for Delivery': 'bg-blue-500/10 text-blue-400',
  'Preparing': 'bg-yellow-500/10 text-yellow-400',
  'Order Placed': 'bg-secondary text-muted-foreground',
}

const statuses = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('orders')
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>(
    Object.fromEntries(mockOrders.map((o) => [o.id, o.status]))
  )
  const [customWeightToggles, setCustomWeightToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(mockProducts.map((p) => [p.id, p.customWeightEnabled]))
  )

  const tabs: { value: Tab; label: string; icon: React.ReactNode }[] = [
    { value: 'orders', label: 'Orders', icon: <ShoppingBag size={15} /> },
    { value: 'products', label: 'Products', icon: <Package size={15} /> },
    { value: 'content', label: 'Content', icon: <Pencil size={15} /> },
    { value: 'analytics', label: 'Analytics', icon: <TrendingUp size={15} /> },
    { value: 'notifications', label: 'Alerts', icon: <Bell size={15} /> },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Admin</p>
            <h1 className="text-4xl font-black tracking-tight">Dashboard</h1>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Orders', value: '1,248', icon: <ShoppingBag size={20} />, delta: '+12%' },
              { label: 'Revenue (Week)', value: '₹50,300', icon: <TrendingUp size={20} />, delta: '+8%' },
              { label: 'Active Orders', value: '23', icon: <Package size={20} />, delta: '3 urgent' },
              { label: 'Best Seller', value: 'Ghost Pepper Mango', icon: <Bell size={20} />, delta: '48 sold' },
            ].map((stat) => (
              <div key={stat.label} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">{stat.icon}</div>
                  <span className="text-xs text-primary font-semibold">{stat.delta}</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="font-bold text-lg leading-snug">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto horizontal-scroll pb-2 mb-6">
            {tabs.map((t) => (
              <button
                key={t.value}
                onClick={() => setTab(t.value)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  tab === t.value ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

            {/* Orders */}
            {tab === 'orders' && (
              <div className="overflow-x-auto rounded-2xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-secondary text-muted-foreground">
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Order ID</th>
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Customer</th>
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Items</th>
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Status</th>
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Time</th>
                      <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrders.map((order) => (
                      <tr key={order.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">#{order.id}</td>
                        <td className="px-4 py-3">{order.customer}</td>
                        <td className="px-4 py-3 text-muted-foreground max-w-xs truncate hidden md:table-cell">{order.items}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColors[orderStatuses[order.id]]}`}>
                            {orderStatuses[order.id]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{order.time}</td>
                        <td className="px-4 py-3">
                          <select
                            value={orderStatuses[order.id]}
                            onChange={(e) => setOrderStatuses({ ...orderStatuses, [order.id]: e.target.value })}
                            className="bg-background border border-border rounded-lg px-2 py-1 text-xs focus:border-primary outline-none"
                          >
                            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Products */}
            {tab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold">Products</h2>
                  <button className="flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-bold px-4 py-2 rounded-xl hover:opacity-90">
                    <Plus size={14} /> Add Product
                  </button>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-secondary text-muted-foreground">
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Name</th>
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Category</th>
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Price</th>
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold hidden md:table-cell">Base / 100g</th>
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Custom Wt.</th>
                        <th className="text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockProducts.map((p) => (
                        <tr key={p.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                          <td className="px-4 py-3 font-semibold">{p.name}</td>
                          <td className="px-4 py-3">
                            <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full capitalize">{p.category}</span>
                          </td>
                          <td className="px-4 py-3 text-primary font-semibold">{p.price}</td>
                          <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                            {p.basePricePer100g ? `₹${p.basePricePer100g}` : '—'}
                          </td>
                          <td className="px-4 py-3">
                            {p.category === 'pickle' ? (
                              <button
                                onClick={() => setCustomWeightToggles((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                                className={cn(
                                  'relative h-6 w-11 rounded-full transition-colors',
                                  customWeightToggles[p.id] ? 'bg-primary' : 'bg-secondary'
                                )}
                                aria-label="Toggle custom weight"
                              >
                                <span className={cn(
                                  'absolute top-0.5 h-5 w-5 rounded-full bg-primary-foreground transition-all',
                                  customWeightToggles[p.id] ? 'right-0.5' : 'left-0.5'
                                )} />
                              </button>
                            ) : (
                              <span className="text-xs text-muted-foreground">N/A</span>
                            )}
                          </td>
                          <td className="px-4 py-3 flex items-center gap-2">
                            <button className="text-muted-foreground hover:text-primary transition-colors"><Pencil size={14} /></button>
                            <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Content */}
            {tab === 'content' && (
              <div className="max-w-lg space-y-4">
                <h2 className="font-bold text-lg">Post an Update</h2>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">Title</label>
                  <input className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:border-primary outline-none" placeholder="e.g. Fresh batch of Pork Pickle ready" />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">Message</label>
                  <textarea rows={4} className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:border-primary outline-none resize-none" placeholder="Write your update..." />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">Type</label>
                  <select className="bg-card border border-border rounded-xl px-4 py-3 text-sm focus:border-primary outline-none w-full">
                    <option>Pickle Update</option>
                    <option>Food Item</option>
                    <option>New Product</option>
                    <option>Announcement</option>
                  </select>
                </div>
                <button className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl hover:opacity-90">
                  Publish Update
                </button>
              </div>
            )}

            {/* Analytics */}
            {tab === 'analytics' && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-bold text-lg mb-4">Weekly Revenue</h2>
                  <div className="bg-card border border-border rounded-2xl p-6 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData}>
                        <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`} />
                        <Tooltip
                          contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '12px', fontSize: 12 }}
                          formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']}
                        />
                        <Line type="monotone" dataKey="revenue" stroke="#A3FF12" strokeWidth={2.5} dot={{ fill: '#A3FF12', r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <h2 className="font-bold text-lg mb-4">Top Selling Items</h2>
                  <div className="bg-card border border-border rounded-2xl p-6 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topItems} layout="vertical">
                        <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis type="category" dataKey="name" width={160} tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '12px', fontSize: 12 }}
                          formatter={(v) => [v, 'Units Sold']}
                        />
                        <Bar dataKey="sales" fill="#A3FF12" radius={[0, 6, 6, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {tab === 'notifications' && (
              <div className="max-w-lg space-y-4">
                <h2 className="font-bold text-lg">WhatsApp Notifications</h2>
                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Order Confirmation</p>
                      <p className="text-xs text-muted-foreground">Send WhatsApp on order placement</p>
                    </div>
                    <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 h-5 w-5 bg-primary-foreground rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Dispatch Alert</p>
                      <p className="text-xs text-muted-foreground">Notify customer when order ships</p>
                    </div>
                    <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 h-5 w-5 bg-primary-foreground rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Review Request</p>
                      <p className="text-xs text-muted-foreground">Request review 2 days after delivery</p>
                    </div>
                    <div className="h-6 w-11 bg-secondary rounded-full relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 h-5 w-5 bg-muted-foreground rounded-full" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">WhatsApp Business API integration required. Connect via Settings.</p>
              </div>
            )}

          </motion.div>
        </div>
      </main>
    </>
  )
}
