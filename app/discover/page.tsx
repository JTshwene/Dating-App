'use client'

import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import MatchModal from '@/components/MatchModal'
import { Flame, Settings } from 'lucide-react'
import Link from 'next/link'

const SwipeDeck = dynamic(() => import('@/components/SwipeDeck'), { ssr: false })

export default function DiscoverPage() {
  return (
    <div className="fixed inset-0 flex flex-col bg-[#0a0a0a]">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-12 pb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
            <Flame size={16} className="text-white" />
          </div>
          <span className="text-xl font-black text-white">Sparq</span>
        </div>
        <Link href="/profile/settings">
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
            <Settings size={18} className="text-white/70" />
          </div>
        </Link>
      </header>

      {/* Swipe Area */}
      <div className="flex-1 relative px-4 pb-2 min-h-0">
        <SwipeDeck />
      </div>

      <Navigation />
      <MatchModal />
    </div>
  )
}
