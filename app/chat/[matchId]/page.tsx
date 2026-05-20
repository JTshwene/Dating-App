'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Send, Heart } from 'lucide-react'
import { useRouter, useParams } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'
import { motion } from 'framer-motion'
import { cn, formatRelativeTime } from '@/lib/utils'

export default function ChatRoomPage() {
  const router = useRouter()
  const params = useParams()
  const matchId = params.matchId as string
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { matches, messages, sendMessage, currentUser } = useAppStore()
  const match = matches.find(m => m.id === matchId)
  const chatMessages = messages[matchId] || []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const handleSend = () => {
    if (!input.trim() || !matchId) return
    sendMessage(matchId, input.trim())
    setInput('')
  }

  if (!match) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <p className="text-white/50">Match not found</p>
      </div>
    )
  }

  const profile = match.other_profile

  return (
    <div className="fixed inset-0 flex flex-col bg-[#0a0a0a]">
      {/* Header */}
      <header className="flex items-center gap-4 px-4 pt-12 pb-4 border-b border-white/10 bg-black/50 backdrop-blur flex-shrink-0">
        <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft size={22} className="text-white" />
        </button>

        <div className="relative">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            {profile?.photos[0] && (
              <img src={profile.photos[0]} alt={profile?.name} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-gray-950" />
        </div>

        <div className="flex-1">
          <h2 className="text-white font-bold">{profile?.name}</h2>
          <p className="text-green-400 text-xs">Online now</p>
        </div>

        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <Heart size={20} className="text-pink-500" />
        </button>
      </header>

      {/* Match badge */}
      {chatMessages.length === 0 && (
        <div className="flex-shrink-0 px-6 py-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-500/10 border border-pink-500/20 px-4 py-2 text-sm text-pink-300">
            <Heart size={14} fill="currentColor" />
            You matched with {profile?.name}! Say hello 👋
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {chatMessages.map((msg, i) => {
          const isMe = msg.sender_id === currentUser?.id || msg.sender_id === 'demo-user'
          const showTime = i === 0 ||
            new Date(chatMessages[i-1].created_at).getTime() < new Date(msg.created_at).getTime() - 300000

          return (
            <div key={msg.id}>
              {showTime && (
                <div className="text-center text-white/20 text-xs my-2">
                  {formatRelativeTime(msg.created_at)}
                </div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn('flex', isMe ? 'justify-end' : 'justify-start')}
              >
                {!isMe && (
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mr-2 mt-1">
                    {profile?.photos[0] && (
                      <img src={profile.photos[0]} alt="" className="w-full h-full object-cover" />
                    )}
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[75%] rounded-2xl px-4 py-3 text-sm',
                    isMe
                      ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-br-md'
                      : 'bg-white/10 text-white rounded-bl-md'
                  )}
                >
                  {msg.content}
                </div>
              </motion.div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 pb-8 pt-4 border-t border-white/10 bg-black/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Message ${profile?.name}...`}
            className="flex-1 bg-white/10 border border-white/10 rounded-full px-5 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-sm"
          />
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center disabled:opacity-30 flex-shrink-0"
          >
            <Send size={18} className="text-white" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
