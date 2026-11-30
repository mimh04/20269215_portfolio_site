'use client'

import { useEffect, useState } from 'react'
import { Images, MessageSquare, User } from 'lucide-react'
import { toast } from 'sonner'
import { checkAdminAuth, logoutAdmin } from '@/lib/storage'

export type AdminTabType = 'gallery' | 'profile' | 'inquiries'

export const adminTabs = [
  { id: 'gallery' as const, label: '갤러리', icon: Images },
  { id: 'profile' as const, label: '프로필', icon: User },
  { id: 'inquiries' as const, label: '커미션/작업 문의 확인', icon: MessageSquare },
]

export function useAdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<AdminTabType>('gallery')

  useEffect(() => {
    setIsAuthenticated(checkAdminAuth())
    setIsLoading(false)
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    logoutAdmin()
    setIsAuthenticated(false)
    toast.success('로그아웃되었습니다')
  }

  return {
    isAuthenticated,
    isLoading,
    activeTab,
    setActiveTab,
    handleLogin,
    handleLogout,
    tabs: adminTabs,
  }
}
