'use client'

import { MessageCircle } from 'lucide-react'
import Navigation from '@/components/Navigation'
import { useAppStore } from '@/store/useAppStore'
import { formatRelativeTime } from '@/lib/utils'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ChatPage() {
  const { matches } = useAppStore()
  const chats = matches.filter(m => m.last_message)

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <header className="px-5 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-1">
          <MessageCircle size={24} className="text-pink-500" fill="currentColor" />
          <h1 className="text-2xl font-black text-white">Messages</h1>
        </div>
        <p className="text-white/40 text-sm">{chats.length} active conversations</p>
      </header>

      {chats.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-20 px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <MessageCircle size={36} className="text-white/20" />
          </div>
          <h2 className="text-white font-bold text-xl mb-2">No messages yet</h2>
          <p className="text-white/40 text-sm">Match with someone to start a conversation</p>
          <Link href="/matches" className="mt-4 text-pink-400 text-sm font-semibold">View your matches →</Link>
        </div>
      ) : (
        <div className="px-5 space-y-2">
          {chats.map((match, i) => (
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
                    <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-gray-950" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`font-semibold ${(match.unread_count ?? 0) > 0 ? 'text-white' : 'text-white/80'}`}>
                        {match.other_profile?.name}
                      </span>
                      {match.last_message && (
                        <span className="text-white/30 text-xs">
                          {formatRelativeTime(match.last_message.created_at)}
                        </span>
                      )}
                    </div>
                    <p className={`text-sm truncate ${(match.unread_count ?? 0) > 0 ? 'text-white font-medium' : 'text-white/40'}`}>
                      {match.last_message?.content}
                    </p>
                  </div>
                  {(match.unread_count ?? 0) > 0 && (
                    <div className="w-5 h-5 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                      {match.unread_count}
                    </div>
                  )}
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
