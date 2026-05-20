export interface Profile {
  id: string
  user_id: string
  name: string
  age: number
  gender: 'male' | 'female' | 'non-binary' | 'other'
  bio: string
  interests: string[]
  photos: string[]
  location: string
  looking_for: 'male' | 'female' | 'everyone'
  is_premium: boolean
  premium_until: string | null
  created_at: string
  updated_at: string
}

export interface Swipe {
  id: string
  swiper_id: string
  swiped_id: string
  direction: 'left' | 'right' | 'super'
  created_at: string
}

export interface Match {
  id: string
  user1_id: string
  user2_id: string
  created_at: string
  other_profile?: Profile
  last_message?: Message
  unread_count?: number
}

export interface Message {
  id: string
  match_id: string
  sender_id: string
  content: string
  read: boolean
  created_at: string
}

export interface Payment {
  id: string
  user_id: string
  amount: number
  currency: string
  payment_method: 'orange_money' | 'myzaka' | 'smega'
  status: 'pending' | 'completed' | 'failed'
  phone_number: string
  plan: string
  created_at: string
}

export interface Like {
  id: string
  liker_id: string
  liked_id: string
  created_at: string
  profile?: Profile
}

export type SwipeDirection = 'left' | 'right' | 'up'

export interface AuthUser {
  id: string
  email: string
}
