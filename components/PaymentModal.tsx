'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Phone, CheckCircle, Loader2, Crown, Star, Zap } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { useAppStore } from '@/store/useAppStore'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
}

type PaymentMethod = 'orange_money' | 'myzaka' | 'smega'
type Step = 'select_plan' | 'select_method' | 'enter_phone' | 'processing' | 'success'

const PAYMENT_METHODS = [
  {
    id: 'orange_money' as PaymentMethod,
    name: 'Orange Money',
    color: 'from-orange-500 to-amber-500',
    icon: '🟠',
    description: 'Pay via Orange Botswana mobile money',
  },
  {
    id: 'myzaka' as PaymentMethod,
    name: 'MyZaka',
    color: 'from-yellow-500 to-orange-500',
    icon: '💛',
    description: 'Pay via MTN MyZaka mobile money',
  },
  {
    id: 'smega' as PaymentMethod,
    name: 'Smega',
    color: 'from-blue-500 to-cyan-500',
    icon: '🔵',
    description: 'Pay via Smega digital wallet',
  },
]

const PLAN = {
  name: 'Premium',
  price: 3,
  currency: 'P',
  period: 'month',
  features: [
    'See who liked your profile',
    'Unlimited super likes',
    'Priority in discovery',
    'Read receipts in chat',
    'Advanced filters',
  ],
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [step, setStep] = useState<Step>('select_plan')
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null)
  const [phone, setPhone] = useState('')
  const { activatePremium } = useAppStore()

  const handleSelectMethod = (method: PaymentMethod) => {
    setSelectedMethod(method)
    setStep('enter_phone')
  }

  const handlePayment = async () => {
    if (!phone || phone.length < 9) return
    setStep('processing')

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000))

    activatePremium()
    setStep('success')
  }

  const handleClose = () => {
    setStep('select_plan')
    setSelectedMethod(null)
    setPhone('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md rounded-t-3xl bg-gray-950 border border-white/10 sm:rounded-3xl overflow-hidden"
          >
            {/* Header */}
            <div className="relative overflow-hidden p-6 pb-0">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-purple-600/20" />
              <div className="relative flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Crown size={24} className="text-yellow-400" />
                  <h2 className="text-xl font-bold text-white">Go Premium</h2>
                </div>
                <button onClick={handleClose} className="rounded-full bg-white/10 p-2">
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Plan Selection */}
              {step === 'select_plan' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="mb-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-purple-600/10 border border-pink-500/20 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-white font-bold text-lg">{PLAN.name} Plan</span>
                      <div className="text-right">
                        <span className="text-3xl font-black text-white">{PLAN.currency}{PLAN.price}</span>
                        <span className="text-white/50 text-sm">/{PLAN.period}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {PLAN.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                          <Star size={14} className="text-yellow-400 flex-shrink-0" fill="currentColor" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button variant="gradient" size="lg" onClick={() => setStep('select_method')} className="w-full">
                    <Zap size={18} className="mr-2" />
                    Unlock Premium
                  </Button>
                </motion.div>
              )}

              {/* Method Selection */}
              {step === 'select_method' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
                  <p className="text-white/60 text-sm mb-4">Choose your payment method</p>
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => handleSelectMethod(method.id)}
                      className="w-full flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left"
                    >
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center text-2xl`}>
                        {method.icon}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{method.name}</div>
                        <div className="text-white/40 text-sm">{method.description}</div>
                      </div>
                    </button>
                  ))}
                  <Button variant="ghost" onClick={() => setStep('select_plan')} className="w-full text-white/40 mt-2">
                    ← Back
                  </Button>
                </motion.div>
              )}

              {/* Phone Entry */}
              {step === 'enter_phone' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-2xl">
                      {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.icon}
                    </span>
                    <div>
                      <div className="text-white font-semibold text-sm">
                        {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}
                      </div>
                      <div className="text-white/40 text-xs">P{PLAN.price}/{PLAN.period}</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2 flex items-center gap-1">
                      <Phone size={14} />
                      Phone Number
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-white/60 text-sm flex-shrink-0">+267</span>
                      <Input
                        type="tel"
                        placeholder="71 XXX XXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <p className="text-white/30 text-xs mt-1">
                      You will receive a confirmation prompt on this number
                    </p>
                  </div>

                  <Button
                    variant="gradient"
                    size="lg"
                    onClick={handlePayment}
                    disabled={phone.length < 9}
                    className="w-full"
                  >
                    Pay P{PLAN.price} Now
                  </Button>
                  <Button variant="ghost" onClick={() => setStep('select_method')} className="w-full text-white/40">
                    ← Back
                  </Button>
                </motion.div>
              )}

              {/* Processing */}
              {step === 'processing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-4 py-8"
                >
                  <Loader2 size={48} className="text-pink-500 animate-spin" />
                  <div className="text-center">
                    <p className="text-white font-semibold text-lg">Processing Payment</p>
                    <p className="text-white/50 text-sm mt-1">
                      Please confirm the payment on your phone...
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Success */}
              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
                  >
                    <CheckCircle size={40} className="text-white" />
                  </motion.div>
                  <div className="text-center">
                    <h3 className="text-white font-bold text-xl">Welcome to Premium! 👑</h3>
                    <p className="text-white/50 text-sm mt-1">
                      You can now see everyone who liked you
                    </p>
                  </div>
                  <Button variant="gradient" size="lg" onClick={handleClose} className="w-full">
                    Explore Premium Features
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
