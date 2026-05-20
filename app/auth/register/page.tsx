'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { INTERESTS } from '@/lib/utils'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [interests, setInterests] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const toggleInterest = (i: string) => {
    if (interests.includes(i)) setInterests(interests.filter(x => x !== i))
    else if (interests.length < 6) setInterests([...interests, i])
  }

  const handleNext = () => setStep(s => s + 1)

  const handleFinish = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    router.push('/discover')
  }

  const steps = [
    {
      title: 'Create Account',
      content: (
        <div className="space-y-4">
          <Input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password (8+ characters)" value={password} onChange={e => setPassword(e.target.value)} />
          <Button variant="gradient" size="lg" className="w-full" onClick={handleNext} disabled={!email || password.length < 6}>
            Continue →
          </Button>
        </div>
      )
    },
    {
      title: 'About You',
      content: (
        <div className="space-y-4">
          <Input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
          <Input type="number" placeholder="Your age" value={age} onChange={e => setAge(e.target.value)} min="18" max="100" />
          <div className="grid grid-cols-3 gap-2">
            {['Male', 'Female', 'Other'].map(g => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`py-3 rounded-2xl text-sm font-medium border transition-all ${
                  gender === g
                    ? 'bg-pink-500/20 border-pink-500 text-pink-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <Button variant="gradient" size="lg" className="w-full" onClick={handleNext} disabled={!name || !age || !gender}>
            Continue →
          </Button>
        </div>
      )
    },
    {
      title: 'Your Interests',
      content: (
        <div className="space-y-4">
          <p className="text-white/40 text-sm">Pick up to 6 interests</p>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.slice(0, 18).map(interest => (
              <button
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                  interests.includes(interest)
                    ? 'bg-pink-500/20 border border-pink-500 text-pink-300'
                    : 'bg-white/5 border border-white/10 text-white/50'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <Button variant="gradient" size="lg" className="w-full" onClick={handleFinish} disabled={loading || interests.length < 1}>
            {loading ? 'Creating profile...' : 'Start Discovering 🎉'}
          </Button>
        </div>
      )
    }
  ]

  const current = steps[step - 1]

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
            <Heart size={28} className="text-white" fill="white" />
          </div>
          <div className="flex gap-2 justify-center mb-4">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i + 1 <= step ? 'w-8 bg-pink-500' : 'w-4 bg-white/20'}`} />
            ))}
          </div>
          <h1 className="text-2xl font-black text-white">{current.title}</h1>
          <p className="text-white/40 text-sm mt-1">Step {step} of {steps.length}</p>
        </div>

        {current.content}

        {step === 1 && (
          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-pink-400 font-semibold">Sign in</Link>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
