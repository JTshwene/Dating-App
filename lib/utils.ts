import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateAge(birthdate: string): number {
  const today = new Date()
  const birth = new Date(birthdate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}

export const INTERESTS = [
  'Music', 'Travel', 'Sports', 'Cooking', 'Art', 'Reading',
  'Gaming', 'Fitness', 'Photography', 'Dancing', 'Movies', 'Hiking',
  'Yoga', 'Coffee', 'Fashion', 'Technology', 'Nature', 'Foodie',
  'Pets', 'Volunteering', 'Spirituality', 'Comedy', 'Business', 'Education'
]

export const MOCK_PROFILES: import('@/types').Profile[] = [
  {
    id: '1',
    user_id: 'u1',
    name: 'Naledi',
    age: 24,
    gender: 'female',
    bio: 'Adventure seeker | Coffee lover ☕ | Looking for someone who can keep up with my energy. Let\'s explore beautiful Botswana together!',
    interests: ['Travel', 'Coffee', 'Hiking', 'Photography'],
    photos: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
    ],
    location: 'Gaborone, Botswana',
    looking_for: 'male',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'u2',
    name: 'Mpho',
    age: 27,
    gender: 'female',
    bio: 'Nurse by day, foodie by night 🍽️ | I believe in real connections and good conversations over great food.',
    interests: ['Cooking', 'Fitness', 'Reading', 'Yoga'],
    photos: [
      'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=600&q=80',
    ],
    location: 'Francistown, Botswana',
    looking_for: 'male',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    user_id: 'u3',
    name: 'Kefilwe',
    age: 23,
    gender: 'female',
    bio: 'Artist 🎨 | Music is my therapy | Looking for someone creative and genuine. Let\'s make beautiful memories!',
    interests: ['Art', 'Music', 'Dancing', 'Movies'],
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80',
    ],
    location: 'Maun, Botswana',
    looking_for: 'everyone',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    user_id: 'u4',
    name: 'Boitumelo',
    age: 26,
    gender: 'female',
    bio: 'Entrepreneur & dreamer ✨ | Building businesses and seeking a partner who shares big dreams. Life is too short for boring!',
    interests: ['Business', 'Technology', 'Travel', 'Coffee'],
    photos: [
      'https://images.unsplash.com/photo-1502767089025-6572583495f4?w=600&q=80',
    ],
    location: 'Gaborone, Botswana',
    looking_for: 'male',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    user_id: 'u5',
    name: 'Dineo',
    age: 25,
    gender: 'female',
    bio: 'Teacher & nature lover 🌿 | Passionate about education and the Kalahari. Looking for kindness above all.',
    interests: ['Education', 'Nature', 'Hiking', 'Pets'],
    photos: [
      'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=600&q=80',
    ],
    location: 'Kasane, Botswana',
    looking_for: 'male',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const MOCK_LIKES: import('@/types').Profile[] = [
  {
    id: '6',
    user_id: 'u6',
    name: 'Tebogo',
    age: 28,
    gender: 'male',
    bio: 'Software engineer who loves the Okavango Delta',
    interests: ['Technology', 'Hiking', 'Coffee'],
    photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80'],
    location: 'Gaborone, Botswana',
    looking_for: 'female',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    user_id: 'u7',
    name: 'Kagiso',
    age: 30,
    gender: 'male',
    bio: 'Chef & food blogger from Francistown',
    interests: ['Cooking', 'Travel', 'Foodie'],
    photos: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80'],
    location: 'Francistown, Botswana',
    looking_for: 'female',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8',
    user_id: 'u8',
    name: 'Neo',
    age: 26,
    gender: 'male',
    bio: 'Musician & traveler exploring Southern Africa',
    interests: ['Music', 'Travel', 'Art'],
    photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80'],
    location: 'Maun, Botswana',
    looking_for: 'female',
    is_premium: false,
    premium_until: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]
