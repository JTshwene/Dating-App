'use client'

import { useState } from 'react'
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion'
import { Heart, X, Star, MapPin, Info } from 'lucide-react'
import type { Profile } from '@/types'
import { cn } from '@/lib/utils'

interface SwipeCardProps {
  profile: Profile
  onSwipe: (direction: 'left' | 'right' | 'super') => void
  isTop: boolean
  index: number
}

export default function SwipeCard({ profile, onSwipe, isTop, index }: SwipeCardProps) {
  const [showInfo, setShowInfo] = useState(false)
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const controls = useAnimation()

  const rotate = useTransform(x, [-300, 0, 300], [-25, 0, 25])
  const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0])

  const likeOpacity = useTransform(x, [0, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0])
  const superOpacity = useTransform(y, [-100, 0], [1, 0])

  const handleDragEnd = async (_: unknown, info: { offset: { x: number; y: number }; velocity: { x: number; y: number } }) => {
    const { x: ox, y: oy } = info.offset
    const { x: vx } = info.velocity

    if (oy < -150 && Math.abs(ox) < 100) {
      await controls.start({ y: -window.innerHeight, opacity: 0, transition: { duration: 0.3 } })
      onSwipe('super')
    } else if (ox > 120 || (ox > 60 && vx > 500)) {
      await controls.start({ x: window.innerWidth + 200, rotate: 30, opacity: 0, transition: { duration: 0.3 } })
      onSwipe('right')
    } else if (ox < -120 || (ox < -60 && vx < -500)) {
      await controls.start({ x: -window.innerWidth - 200, rotate: -30, opacity: 0, transition: { duration: 0.3 } })
      onSwipe('left')
    } else {
      controls.start({ x: 0, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } })
    }
  }

  const handleActionButton = async (action: 'left' | 'right' | 'super') => {
    if (action === 'right') {
      await controls.start({ x: window.innerWidth + 200, rotate: 30, opacity: 0, transition: { duration: 0.4 } })
    } else if (action === 'left') {
      await controls.start({ x: -window.innerWidth - 200, rotate: -30, opacity: 0, transition: { duration: 0.4 } })
    } else {
      await controls.start({ y: -window.innerHeight, opacity: 0, transition: { duration: 0.4 } })
    }
    onSwipe(action)
  }

  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0"
        style={{
          scale: 0.95 - index * 0.03,
          y: index * 10,
          zIndex: -index,
        }}
      >
        <div className="h-full w-full overflow-hidden rounded-3xl bg-gray-900">
          {profile.photos[0] && (
            <img
              src={profile.photos[0]}
              alt={profile.name}
              className="h-full w-full object-cover opacity-60"
            />
          )}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      animate={controls}
      onDragEnd={handleDragEnd}
      style={{ x, y, rotate, opacity, zIndex: 10 }}
      whileDrag={{ scale: 1.02 }}
    >
      <div className="relative h-full overflow-hidden rounded-3xl bg-gray-900 shadow-2xl">
        {/* Photo */}
        <div className="relative h-full">
          {profile.photos.length > 0 && (
            <img
              src={profile.photos[currentPhoto]}
              alt={profile.name}
              className="h-full w-full object-cover"
              draggable={false}
            />
          )}

          {/* Photo indicators */}
          {profile.photos.length > 1 && (
            <div className="absolute top-4 left-0 right-0 flex gap-1 px-3">
              {profile.photos.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex-1 h-1 rounded-full transition-all',
                    i === currentPhoto ? 'bg-white' : 'bg-white/40'
                  )}
                />
              ))}
            </div>
          )}

          {/* Photo tap zones */}
          {profile.photos.length > 1 && (
            <>
              <div
                className="absolute left-0 top-0 h-full w-1/2"
                onClick={() => setCurrentPhoto(Math.max(0, currentPhoto - 1))}
              />
              <div
                className="absolute right-0 top-0 h-full w-1/2"
                onClick={() => setCurrentPhoto(Math.min(profile.photos.length - 1, currentPhoto + 1))}
              />
            </>
          )}

          {/* Swipe Indicators */}
          <motion.div
            className="absolute left-6 top-12 rounded-xl border-4 border-green-400 bg-green-400/20 px-4 py-2"
            style={{ opacity: likeOpacity, rotate: -15 }}
          >
            <span className="text-2xl font-black text-green-400">LIKE</span>
          </motion.div>

          <motion.div
            className="absolute right-6 top-12 rounded-xl border-4 border-red-400 bg-red-400/20 px-4 py-2"
            style={{ opacity: nopeOpacity, rotate: 15 }}
          >
            <span className="text-2xl font-black text-red-400">NOPE</span>
          </motion.div>

          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-12 rounded-xl border-4 border-blue-400 bg-blue-400/20 px-4 py-2"
            style={{ opacity: superOpacity }}
          >
            <span className="text-2xl font-black text-blue-400">SUPER</span>
          </motion.div>

          {/* Gradient overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Profile info */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            {!showInfo ? (
              <>
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-white">
                      {profile.name}, {profile.age}
                    </h2>
                    <div className="flex items-center gap-1 text-white/70 text-sm mt-1">
                      <MapPin size={14} />
                      <span>{profile.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setShowInfo(!showInfo) }}
                    className="rounded-full bg-white/20 p-2 backdrop-blur"
                  >
                    <Info size={18} className="text-white" />
                  </button>
                </div>

                {/* Interests */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {profile.interests.slice(0, 3).map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-medium text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-black/60 backdrop-blur p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-white">{profile.name}, {profile.age}</h2>
                  <button onClick={(e) => { e.stopPropagation(); setShowInfo(false) }}>
                    <X size={18} className="text-white/60" />
                  </button>
                </div>
                <p className="text-white/80 text-sm mb-3">{profile.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-4">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => handleActionButton('left')}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg shadow-red-500/20 border-2 border-red-400/30"
              >
                <X size={28} className="text-red-500" strokeWidth={3} />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => handleActionButton('super')}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg shadow-blue-500/20 border-2 border-blue-400/30"
              >
                <Star size={20} className="text-blue-500" fill="currentColor" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => handleActionButton('right')}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg shadow-green-500/20 border-2 border-green-400/30"
              >
                <Heart size={28} className="text-green-500" fill="currentColor" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
