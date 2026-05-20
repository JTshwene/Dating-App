'use client'

import { useState } from 'react'
import { Heart, Crown, Lock } from 'lucide-react'
import Navigation from '@/components/Navigation'
import PaymentModal from '@/components/PaymentModal'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export default function LikesPage() {
  const { isPremium, getLikes } = useAppStore()
  const [showPayment, setShowPayment] = useState(false)
  const likes = getLikes()

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-1">
          <Heart size={24} className="text-pink-500" fill="currentColor" />
          <h1 className="text-2xl font-black text-white">Who Liked You</h1>
        </div>
        <p className="text-white/40 text-sm">{likes.length} people liked your profile</p>
      </header>

      {/* Content */}
      {!isPremium ? (
        <div className="px-5">
          {/* Blurred grid preview */}
          <div className="relative mb-6">
            <div className="grid grid-cols-2 gap-3">
              {likes.map((profile, i) => (
                <div key={profile.id} className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src={profile.photos[0]}
                    alt="Someone liked you"
                    className={`w-full h-full object-cover ${i > 0 ? 'blur-xl' : 'blur-sm'}`}
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Lock size={24} className="text-white" />
                  </div>
                  {i === 0 && (
                    <div className="absolute bottom-3 left-0 right-0 text-center">
                      <span className="text-white font-bold text-sm blur-sm">{profile.name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Unlock overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="bg-gray-950/95 backdrop-blur-sm rounded-3xl border border-white/10 p-8 mx-4 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                  <Crown size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-black text-white mb-2">See Who Likes You</h2>
                <p className="text-white/50 text-sm mb-6">
                  Upgrade to Premium for just <span className="text-pink-400 font-bold">P3/month</span> and see all {likes.length} profiles that liked you.
                </p>
                <Button variant="gradient" size="lg" onClick={() => setShowPayment(true)} className="w-full">
                  <Crown size={18} className="mr-2" />
                  Unlock Premium — P3/mo
                </Button>
                <p className="text-white/30 text-xs mt-3">Pay with Orange Money, MTN MyZaka, or Smega</p>
              </div>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="px-5">
          <div className="mb-4 flex items-center gap-2 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 px-4 py-3">
            <Crown size={18} className="text-yellow-400" />
            <span className="text-yellow-300 text-sm font-medium">Premium Active — See all your admirers!</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {likes.map((profile) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden"
              >
                <img
                  src={profile.photos[0]}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-bold">{profile.name}, {profile.age}</p>
                  <p className="text-white/60 text-xs">{profile.location}</p>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center">
                  <Heart size={16} className="text-white" fill="white" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <Navigation />
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} />
    </div>
  )
}
