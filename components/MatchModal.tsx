'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'
import { Button } from './ui/button'

export default function MatchModal() {
  const { showMatchModal, lastMatch, setShowMatchModal, matches } = useAppStore()
  const router = useRouter()

  const handleChat = () => {
    setShowMatchModal(false)
    const match = matches.find(m => m.other_profile?.id === lastMatch?.id)
    if (match) router.push(`/chat/${match.id}`)
  }

  return (
    <AnimatePresence>
      {showMatchModal && lastMatch && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 100 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="relative mx-4 overflow-hidden rounded-3xl bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700 p-1"
          >
            <div className="rounded-3xl bg-gray-950 p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600"
              >
                <Heart size={40} className="text-white" fill="white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="mb-2 text-4xl font-black text-white">It&apos;s a Match!</h2>
                <p className="mb-6 text-white/60">
                  You and <span className="font-bold text-pink-400">{lastMatch.name}</span> liked each other!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-8 flex items-center justify-center gap-4"
              >
                <div className="relative">
                  <div className="h-20 w-20 overflow-hidden rounded-full ring-4 ring-purple-500">
                    <img
                      src={lastMatch.photos[0]}
                      alt={lastMatch.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="h-2 w-2 rounded-full bg-pink-400"
                    />
                  ))}
                </div>
                <div className="h-20 w-20 overflow-hidden rounded-full ring-4 ring-pink-500">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
                    alt="You"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col gap-3"
              >
                <Button variant="gradient" size="lg" onClick={handleChat} className="w-full">
                  <MessageCircle size={20} className="mr-2" />
                  Send a Message
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowMatchModal(false)}
                  className="w-full text-white/50"
                >
                  Keep Swiping
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <button
            onClick={() => setShowMatchModal(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"
          >
            <X size={20} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
