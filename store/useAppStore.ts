import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Profile, Match, Message } from '@/types'
import { MOCK_PROFILES, MOCK_LIKES } from '@/lib/utils'

interface AppState {
  // Auth
  currentUser: Profile | null
  isAuthenticated: boolean

  // Discover
  profiles: Profile[]
  currentIndex: number
  likedProfiles: string[]
  passedProfiles: string[]

  // Matches
  matches: Match[]

  // Messages
  messages: Record<string, Message[]>

  // Premium
  isPremium: boolean

  // UI
  showMatchModal: boolean
  lastMatch: Profile | null

  // Actions
  setCurrentUser: (user: Profile | null) => void
  setIsAuthenticated: (value: boolean) => void
  likeProfile: (profileId: string) => void
  passProfile: (profileId: string) => void
  superLikeProfile: (profileId: string) => void
  setShowMatchModal: (value: boolean) => void
  setLastMatch: (profile: Profile | null) => void
  sendMessage: (matchId: string, content: string) => void
  activatePremium: () => void
  resetDiscover: () => void
  getLikes: () => Profile[]
}

const DEMO_USER: Profile = {
  id: 'demo-user',
  user_id: 'demo-user',
  name: 'Demo User',
  age: 25,
  gender: 'male',
  bio: 'Just exploring this awesome app!',
  interests: ['Travel', 'Coffee', 'Music'],
  photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80'],
  location: 'Gaborone, Botswana',
  looking_for: 'female',
  is_premium: false,
  premium_until: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

const DEMO_MATCHES: Match[] = [
  {
    id: 'match-1',
    user1_id: 'demo-user',
    user2_id: '1',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    other_profile: MOCK_PROFILES[0],
    last_message: {
      id: 'msg-1',
      match_id: 'match-1',
      sender_id: '1',
      content: 'Hey! I noticed we matched 😊 How are you?',
      read: false,
      created_at: new Date(Date.now() - 1800000).toISOString(),
    },
    unread_count: 1,
  },
]

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: DEMO_USER,
      isAuthenticated: true,
      profiles: MOCK_PROFILES,
      currentIndex: 0,
      likedProfiles: [],
      passedProfiles: [],
      matches: DEMO_MATCHES,
      messages: {
        'match-1': [
          {
            id: 'msg-1',
            match_id: 'match-1',
            sender_id: '1',
            content: 'Hey! I noticed we matched 😊 How are you?',
            read: false,
            created_at: new Date(Date.now() - 1800000).toISOString(),
          },
        ],
      },
      isPremium: false,
      showMatchModal: false,
      lastMatch: null,

      setCurrentUser: (user) => set({ currentUser: user }),
      setIsAuthenticated: (value) => set({ isAuthenticated: value }),

      likeProfile: (profileId) => {
        const state = get()
        const profile = state.profiles.find(p => p.id === profileId)
        const newLiked = [...state.likedProfiles, profileId]

        // Simulate 40% match rate
        const isMatch = Math.random() < 0.4

        const updates: Partial<AppState> = {
          likedProfiles: newLiked,
          currentIndex: state.currentIndex + 1,
        }

        if (isMatch && profile) {
          const newMatch: Match = {
            id: `match-${Date.now()}`,
            user1_id: 'demo-user',
            user2_id: profileId,
            created_at: new Date().toISOString(),
            other_profile: profile,
            last_message: undefined,
            unread_count: 0,
          }
          updates.matches = [...state.matches, newMatch]
          updates.showMatchModal = true
          updates.lastMatch = profile
        }

        set(updates)
      },

      passProfile: (profileId) => {
        const state = get()
        set({
          passedProfiles: [...state.passedProfiles, profileId],
          currentIndex: state.currentIndex + 1,
        })
      },

      superLikeProfile: (profileId) => {
        const state = get()
        const profile = state.profiles.find(p => p.id === profileId)
        const newLiked = [...state.likedProfiles, profileId]
        const newMatch: Match = {
          id: `match-${Date.now()}`,
          user1_id: 'demo-user',
          user2_id: profileId,
          created_at: new Date().toISOString(),
          other_profile: profile,
          last_message: undefined,
          unread_count: 0,
        }
        set({
          likedProfiles: newLiked,
          currentIndex: state.currentIndex + 1,
          matches: [...state.matches, newMatch],
          showMatchModal: true,
          lastMatch: profile || null,
        })
      },

      setShowMatchModal: (value) => set({ showMatchModal: value }),
      setLastMatch: (profile) => set({ lastMatch: profile }),

      sendMessage: (matchId, content) => {
        const state = get()
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          match_id: matchId,
          sender_id: 'demo-user',
          content,
          read: false,
          created_at: new Date().toISOString(),
        }
        const existing = state.messages[matchId] || []
        const newMessages = { ...state.messages, [matchId]: [...existing, newMessage] }

        const updatedMatches = state.matches.map(m =>
          m.id === matchId ? { ...m, last_message: newMessage, unread_count: 0 } : m
        )

        set({ messages: newMessages, matches: updatedMatches })

        // Simulate reply after 2-4 seconds
        const match = state.matches.find(m => m.id === matchId)
        if (match?.other_profile) {
          const replies = [
            "That's so interesting! Tell me more 😊",
            "Haha I love that! 😄",
            "Really? That's amazing!",
            "We should definitely meet up sometime! ☕",
            "You seem really cool 💫",
            "I was thinking the same thing!",
          ]
          const reply = replies[Math.floor(Math.random() * replies.length)]
          setTimeout(() => {
            const currentState = useAppStore.getState()
            const replyMsg: Message = {
              id: `msg-${Date.now()}`,
              match_id: matchId,
              sender_id: match.other_profile!.id,
              content: reply,
              read: false,
              created_at: new Date().toISOString(),
            }
            const curr = currentState.messages[matchId] || []
            useAppStore.setState({
              messages: { ...currentState.messages, [matchId]: [...curr, replyMsg] }
            })
          }, 2000 + Math.random() * 2000)
        }
      },

      activatePremium: () => {
        const state = get()
        if (state.currentUser) {
          set({
            isPremium: true,
            currentUser: { ...state.currentUser, is_premium: true },
          })
        }
      },

      resetDiscover: () => set({ currentIndex: 0, likedProfiles: [], passedProfiles: [] }),

      getLikes: () => MOCK_LIKES,
    }),
    {
      name: 'dating-app-store',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        likedProfiles: state.likedProfiles,
        passedProfiles: state.passedProfiles,
        matches: state.matches,
        messages: state.messages,
        isPremium: state.isPremium,
        currentIndex: state.currentIndex,
      }),
    }
  )
)
