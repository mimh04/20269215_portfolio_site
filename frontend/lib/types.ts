// Gallery item types
export interface GalleryItem {
  id: string
  title: string
  description: string
  images: string[] // URLs from Vercel Blob
  category: 'webtoon' | 'story' | 'storyboard' | 'ld' | 'sd'
  layout?: {
    variant: 'webtoon-story'
    cards: Array<{
      title: string
      description: string
      link?: string
    }>
  }
  createdAt: string
  updatedAt: string
}

// Profile type
export interface Profile {
  name: string
  bio: string
  avatar: string
  contact?: string
  email?: string
  socialLinks: {
    platform: string
    url: string
  }[]
}

// Commission inquiry types
export interface CommissionInquiry {
  id: string
  name: string
  email: string
  projectType: string
  budget: string
  deadline: string
  description: string
  referenceImages: string[]
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  chatMessages: ChatMessage[]
}

export interface ChatMessage {
  id: string
  sender: 'user' | 'admin'
  message: string
  timestamp: string
}

// Navigation types
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const navigationItems: NavItem[] = [
  {
    label: '소개',
    href: '/introduction',
  },
  {
    label: '작품',
    href: '/works',
    children: [
      { label: '웹툰', href: '/works/webtoon' },
      { label: '오리지널 기획안', href: '/works/story' },
      { label: '콘티', href: '/works/storyboard' },
    ],
  },
  {
    label: '일러스트',
    href: '/illustrations',
  },
  {
    label: '커미션/작업 문의',
    href: '/commission',
  },
]
