'use client'

import { useAppStore } from '@/store/useAppStore'
import SwipeCard from './SwipeCard'
import { RefreshCw, Flame } from 'lucide-react'
import { Button } from './ui/button'
import { motion } from 'framer-motion'

export default function SwipeDeck() {
  const { profiles, currentIndex, likeProfile, passProfile, superLikeProfile, resetDiscover } = useAppStore()

  const remaining = profiles.slice(currentIndex, currentIndex + 3)
  const isFinished = currentIndex >= profiles.length

  if (isFinished) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center px-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring' }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-500/30"
        >
          <Flame size={48} className="text-pink-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">You&apos;ve seen everyone!</h2>
        <p className="text-white/50 mb-8">Come back later for new profiles, or refresh to see them again.</p>
        <Button variant="gradient" onClick={resetDiscover}>
          <RefreshCw size={18} className="mr-2" />
          Refresh Profiles
        </Button>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full">
      {remaining.map((profile, i) => (
        <SwipeCard
          key={profile.id}
          profile={profile}
          onSwipe={(direction) => {
            if (direction === 'right') likeProfile(profile.id)
            else if (direction === 'left') passProfile(profile.id)
            else superLikeProfile(profile.id)
          }}
          isTop={i === 0}
          index={i}
        />
      ))}
    </div>
  )
}
