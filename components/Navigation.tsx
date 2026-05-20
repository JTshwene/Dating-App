'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, MessageCircle, Flame, User, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

const navItems = [
  { href: '/discover', icon: Flame, label: 'Discover' },
  { href: '/likes', icon: Heart, label: 'Likes' },
  { href: '/matches', icon: Star, label: 'Matches' },
  { href: '/chat', icon: MessageCircle, label: 'Chat' },
  { href: '/profile', icon: User, label: 'Profile' },
]

export default function Navigation() {
  const pathname = usePathname()
  const { matches } = useAppStore()
  const unreadCount = matches.reduce((sum, m) => sum + (m.unread_count || 0), 0)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t border-white/10 safe-area-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto px-2 py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          const showBadge = href === '/chat' && unreadCount > 0

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-200',
                isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
              )}
            >
              <div className="relative">
                <Icon
                  size={24}
                  className={cn(
                    'transition-all duration-200',
                    isActive && 'drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]'
                  )}
                  fill={isActive ? 'currentColor' : 'none'}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </div>
              <span className={cn('text-xs font-medium', isActive ? 'opacity-100' : 'opacity-0')}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
