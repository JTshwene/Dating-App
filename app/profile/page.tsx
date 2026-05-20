'use client'

import { useState } from 'react'
import { User, Settings, Crown, Edit3, MapPin, LogOut, Bell, Shield } from 'lucide-react'
import Navigation from '@/components/Navigation'
import PaymentModal from '@/components/PaymentModal'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ProfilePage() {
  const { currentUser, isPremium } = useAppStore()
  const [showPayment, setShowPayment] = useState(false)

  if (!currentUser) return null

  const settingsItems = [
    { icon: Edit3, label: 'Edit Profile', href: '/profile/edit', color: 'text-blue-400' },
    { icon: Bell, label: 'Notifications', href: '/profile/notifications', color: 'text-purple-400' },
    { icon: Shield, label: 'Privacy & Safety', href: '/profile/privacy', color: 'text-green-400' },
    { icon: Settings, label: 'Settings', href: '/profile/settings', color: 'text-gray-400' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      {/* Profile hero */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-pink-900/50 to-purple-900/50" />
        <div className="absolute -bottom-16 left-0 right-0 flex flex-col items-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-pink-500 shadow-2xl shadow-pink-500/30">
              {currentUser.photos[0] ? (
                <img src={currentUser.photos[0]} alt={currentUser.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <User size={48} className="text-white/30" />
                </div>
              )}
            </div>
            {isPremium && (
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Crown size={16} className="text-white" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-20 px-5">
        {/* Name & info */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-white">
            {currentUser.name}, {currentUser.age}
          </h1>
          <div className="flex items-center justify-center gap-1 text-white/40 text-sm mt-1">
            <MapPin size={14} />
            <span>{currentUser.location}</span>
          </div>
          {isPremium && (
            <div className="inline-flex items-center gap-1 mt-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 text-xs text-yellow-400 font-medium">
              <Crown size={12} />
              Premium Member
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Likes', value: '12' },
            { label: 'Matches', value: '4' },
            { label: 'Messages', value: '28' },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="text-white/40 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="mb-6 rounded-2xl bg-white/5 border border-white/10 p-4">
          <h3 className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">About</h3>
          <p className="text-white/80 text-sm">{currentUser.bio || 'No bio yet — add one!'}</p>
        </div>

        {/* Interests */}
        <div className="mb-6">
          <h3 className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {currentUser.interests.map((interest) => (
              <span key={interest} className="rounded-full bg-pink-500/10 border border-pink-500/20 px-3 py-1.5 text-sm text-pink-300">
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Premium CTA */}
        {!isPremium && (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowPayment(true)}
            className="w-full mb-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Crown size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Upgrade to Premium</div>
                <div className="text-white/40 text-xs">See who liked you • P3/month</div>
              </div>
              <div className="ml-auto text-white/30 text-xs">→</div>
            </div>
          </motion.button>
        )}

        {/* Settings */}
        <div className="space-y-2 mb-6">
          {settingsItems.map(({ icon: Icon, label, href, color }) => (
            <Link key={href} href={href}>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <Icon size={20} className={color} />
                <span className="text-white text-sm font-medium">{label}</span>
                <span className="ml-auto text-white/20">→</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Sign out */}
        <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors mb-4">
          <LogOut size={18} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>

      <Navigation />
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} />
    </div>
  )
}
