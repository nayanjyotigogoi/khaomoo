'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronRight, MapPin, Clock, CreditCard, CheckCircle } from 'lucide-react'
import Navbar from '@/components/navbar'
import { useCartStore } from '@/lib/store'

const steps = ['Address', 'Delivery', 'Payment', 'Summary']

const timeSlots = ['12:00 PM – 1:00 PM', '1:00 PM – 2:00 PM', '6:00 PM – 7:00 PM', '7:00 PM – 8:00 PM']

export default function CheckoutPage() {
  const [step, setStep] = useState(0)
  const [address, setAddress] = useState({ name: '', phone: '', flat: '', area: '', city: '', pincode: '' })
  const [timeSlot, setTimeSlot] = useState(timeSlots[0])
  const [payment, setPayment] = useState<'upi' | 'card'>('upi')
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()

  const subtotal = total()
  const delivery = 49
  const gst = Math.round(subtotal * 0.05)
  const igst = Math.round(subtotal * 0.025)
  const grandTotal = subtotal + delivery + gst + igst

  const placeOrder = () => {
    clearCart()
    router.push('/order-success')
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-4xl font-black mb-8">Checkout</h1>

          {/* Step indicators */}
          <div className="flex items-center gap-2 mb-10">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-full transition-colors ${
                    i === step
                      ? 'bg-primary text-primary-foreground'
                      : i < step
                      ? 'text-primary cursor-pointer'
                      : 'text-muted-foreground'
                  }`}
                >
                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold ${i <= step ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                    {i < step ? '✓' : i + 1}
                  </span>
                  {s}
                </button>
                {i < steps.length - 1 && <ChevronRight size={14} className="text-border" />}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Form area */}
            <div className="md:col-span-3">
              <AnimatePresence mode="wait">
                {/* Step 0: Address */}
                {step === 0 && (
                  <motion.div key="address" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-4">
                    <h2 className="text-xl font-bold flex items-center gap-2"><MapPin size={18} className="text-primary" /> Delivery Address</h2>
                    {[
                      { key: 'name', label: 'Full Name', type: 'text' },
                      { key: 'phone', label: 'Phone Number', type: 'tel' },
                      { key: 'flat', label: 'Flat / House No.', type: 'text' },
                      { key: 'area', label: 'Area / Street', type: 'text' },
                      { key: 'city', label: 'City', type: 'text' },
                      { key: 'pincode', label: 'Pincode', type: 'text' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1.5">{field.label}</label>
                        <input
                          type={field.type}
                          value={address[field.key as keyof typeof address]}
                          onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                          className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:border-primary outline-none transition-colors"
                          placeholder={field.label}
                        />
                      </div>
                    ))}
                    <button onClick={() => setStep(1)} className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity mt-2">
                      Continue
                    </button>
                  </motion.div>
                )}

                {/* Step 1: Delivery */}
                {step === 1 && (
                  <motion.div key="delivery" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-4">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Clock size={18} className="text-primary" /> Delivery Time</h2>
                    <p className="text-sm text-muted-foreground">Select a time slot for food delivery. Pickles ship within 2–3 business days.</p>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setTimeSlot(slot)}
                          className={`p-4 rounded-xl border text-sm font-medium text-left transition-all ${
                            timeSlot === slot ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/40'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep(2)} className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity mt-2">
                      Continue
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-4">
                    <h2 className="text-xl font-bold flex items-center gap-2"><CreditCard size={18} className="text-primary" /> Payment Method</h2>
                    {[
                      { value: 'upi', label: 'UPI', desc: 'Pay via Google Pay, PhonePe, BHIM — Recommended' },
                      { value: 'card', label: 'Card', desc: 'Credit or Debit card — Visa, Mastercard, RuPay' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setPayment(opt.value as 'upi' | 'card')}
                        className={`w-full p-4 rounded-xl border text-left transition-all ${
                          payment === opt.value ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40'
                        }`}
                      >
                        <p className="font-semibold text-sm">{opt.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                      </button>
                    ))}
                    <button onClick={() => setStep(3)} className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity mt-2">
                      Review Order
                    </button>
                  </motion.div>
                )}

                {/* Step 3: Summary */}
                {step === 3 && (
                  <motion.div key="summary" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2"><CheckCircle size={18} className="text-primary" /> Order Summary</h2>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id + (item.size || '')} className="flex gap-3 items-center">
                          <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.name}</p>
                            {item.size && <p className="text-xs text-muted-foreground capitalize">{item.size}</p>}
                          </div>
                          <p className="text-sm font-bold text-primary flex-shrink-0">×{item.quantity} — ₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-4 space-y-2 text-sm">
                      <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>Delivery</span><span>₹{delivery}</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>GST (5%)</span><span>₹{gst}</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>IGST (2.5%)</span><span>₹{igst}</span></div>
                      <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span className="text-primary">₹{grandTotal.toLocaleString('en-IN')}</span></div>
                    </div>
                    <div className="bg-secondary rounded-xl p-4 text-sm space-y-1">
                      <p><span className="text-muted-foreground">Delivering to:</span> {address.flat}, {address.area}, {address.city} {address.pincode}</p>
                      <p><span className="text-muted-foreground">Time slot:</span> {timeSlot}</p>
                      <p><span className="text-muted-foreground">Payment:</span> {payment.toUpperCase()}</p>
                    </div>
                    <button onClick={placeOrder} className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity glow-neon">
                      Place Order
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mini cart summary */}
            <div className="md:col-span-2">
              <div className="bg-card border border-border rounded-2xl p-5 sticky top-24">
                <p className="font-bold mb-4">Cart ({items.length} items)</p>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id + (item.size || '')} className="flex justify-between text-sm gap-2">
                      <span className="text-muted-foreground truncate">{item.name} {item.size ? `(${item.size})` : ''} ×{item.quantity}</span>
                      <span className="font-semibold flex-shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-border space-y-1.5 text-xs text-muted-foreground">
                  <p className="font-semibold text-foreground">Prepaid Orders Only — No COD</p>
                  <p>Pan India Shipping Available</p>
                  <a href="https://wa.me/916001498277" target="_blank" rel="noopener noreferrer" className="block text-primary hover:underline">WhatsApp: 6001498277</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
