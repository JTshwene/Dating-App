'use client'

import { Star, MessageCircle } from 'lucide-react'
import Navigation from '@/components/Navigation'
import { useAppStore } from '@/store/useAppStore'
import { formatRelativeTime } from '@/lib/utils'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function MatchesPage() {
  const { matches } = useAppStore()

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <header className="px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-1">
          <Star size={24} className="text-yellow-400" fill="currentColor" />
          <h1 className="text-2xl font-black text-white">Matches</h1>
        </div>
        <p className="text-white/40 text-sm">{matches.length} matches total</p>
      </header>

      {matches.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-20 px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Star size={36} className="text-white/20" />
          </div>
          <h2 className="text-white font-bold text-xl mb-2">No matches yet</h2>
          <p className="text-white/40 text-sm">Keep swiping to find your matches!</p>
        </div>
      ) : (
        <div className="px-5 space-y-3">
          {/* New matches row */}
          <div className="mb-4">
            <h2 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">New Matches</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {matches.slice(0, 5).map((match) => (
                <Link key={match.id} href={`/chat/${match.id}`}>
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-pink-500">
                        {match.other_profile?.photos[0] && (
                          <img
                            src={match.other_profile.photos[0]}
                            alt={match.other_profile.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      {!match.last_message && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-pink-500 border-2 border-gray-950" />
                      )}
                    </div>
                    <span className="text-white text-xs font-medium">{match.other_profile?.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* All matches as list */}
          <h2 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">All Matches</h2>
          {matches.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/chat/${match.id}`}>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full overflow-hidden">
                      {match.other_profile?.photos[0] && (
                        <img
                          src={match.other_profile.photos[0]}
                          alt={match.other_profile.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    {(match.unread_count ?? 0) > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center font-bold">
                        {match.unread_count}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-white font-semibold">{match.other_profile?.name}</span>
                      {match.last_message && (
                        <span className="text-white/30 text-xs">{formatRelativeTime(match.last_message.created_at)}</span>
                      )}
                    </div>
                    <p className="text-white/40 text-sm truncate">
                      {match.last_message?.content || 'Say hello! 👋'}
                    </p>
                  </div>
                  <MessageCircle size={18} className="text-white/20 flex-shrink-0" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      <Navigation />
    </div>
  )
}
