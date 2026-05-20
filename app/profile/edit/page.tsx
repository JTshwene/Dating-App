'use client'

import { useState } from 'react'
import { ArrowLeft, Camera, Plus, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { INTERESTS } from '@/lib/utils'

export default function EditProfilePage() {
  const router = useRouter()
  const { currentUser, setCurrentUser } = useAppStore()

  const [name, setName] = useState(currentUser?.name || '')
  const [bio, setBio] = useState(currentUser?.bio || '')
  const [location, setLocation] = useState(currentUser?.location || '')
  const [interests, setInterests] = useState<string[]>(currentUser?.interests || [])
  const [saving, setSaving] = useState(false)

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest))
    } else if (interests.length < 8) {
      setInterests([...interests, interest])
    }
  }

  const handleSave = async () => {
    if (!currentUser) return
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setCurrentUser({ ...currentUser, name, bio, location, interests })
    setSaving(false)
    router.back()
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      <header className="flex items-center gap-4 px-5 pt-12 pb-6">
        <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-white/10">
          <ArrowLeft size={22} className="text-white" />
        </button>
        <h1 className="text-xl font-black text-white">Edit Profile</h1>
      </header>

      <div className="px-5 space-y-6">
        {/* Photo */}
        <div>
          <h3 className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Photos</h3>
          <div className="grid grid-cols-3 gap-2">
            {currentUser?.photos.map((photo, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden">
                <img src={photo} alt="" className="w-full h-full object-cover" />
                <button className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center">
                  <X size={12} className="text-white" />
                </button>
              </div>
            ))}
            <button className="aspect-square rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-1 hover:border-pink-500/50 transition-colors">
              <Camera size={20} className="text-white/30" />
              <span className="text-white/20 text-xs">Add</span>
            </button>
          </div>
        </div>

        {/* Name */}
        <div>
          <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">Name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell others about yourself..."
            rows={4}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500/50 resize-none text-sm"
          />
          <p className="text-white/20 text-xs mt-1 text-right">{bio.length}/300</p>
        </div>

        {/* Location */}
        <div>
          <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">Location</label>
          <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Gaborone, Botswana" />
        </div>

        {/* Interests */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white/50 text-xs font-semibold uppercase tracking-wider">Interests</h3>
            <span className="text-white/30 text-xs">{interests.length}/8</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => {
              const selected = interests.includes(interest)
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                    selected
                      ? 'bg-pink-500/20 border border-pink-500 text-pink-300'
                      : 'bg-white/5 border border-white/10 text-white/50'
                  }`}
                >
                  {selected && <Plus size={12} className="inline mr-1 rotate-45" />}
                  {interest}
                </button>
              )
            })}
          </div>
        </div>

        <Button
          variant="gradient"
          size="lg"
          onClick={handleSave}
          disabled={saving || !name.trim()}
          className="w-full"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  )
}
