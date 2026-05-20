import Link from 'next/link'
import { Heart, Zap, Shield, Star } from 'lucide-react'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Hero */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/30 via-transparent to-purple-900/30" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          {/* Logo */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-pink-500/40">
              <Heart size={28} className="text-white" fill="white" />
            </div>
            <span className="text-4xl font-black text-white tracking-tight">Sparq</span>
          </div>

          <h1 className="text-5xl font-black text-white mb-4 leading-tight">
            Find Your<br />
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Perfect Match
            </span>
          </h1>
          <p className="text-white/60 text-lg mb-12 max-w-sm mx-auto">
            Botswana&apos;s dating app. Connect with amazing people across Gaborone, Francistown, Maun and beyond.
          </p>

          <div className="flex flex-col gap-4 max-w-xs mx-auto">
            <Link
              href="/discover"
              className="w-full py-4 px-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg shadow-xl shadow-pink-500/30 hover:opacity-90 transition-opacity text-center"
            >
              Start Discovering
            </Link>
            <Link
              href="/auth/login"
              className="w-full py-4 px-8 rounded-full border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors text-center"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="px-6 pb-16">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {[
            { icon: Zap, title: 'Instant Match', desc: 'Match when you both swipe right', color: 'from-yellow-500 to-orange-500' },
            { icon: Heart, title: 'Real Connections', desc: 'Chat only with your matches', color: 'from-pink-500 to-rose-500' },
            { icon: Shield, title: 'Safe & Secure', desc: 'Your privacy is our priority', color: 'from-green-500 to-teal-500' },
            { icon: Star, title: 'Premium Perks', desc: 'See who liked you for P3/mo', color: 'from-purple-500 to-indigo-500' },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
              <p className="text-white/40 text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
