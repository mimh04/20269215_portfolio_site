'use client'

import { AdminLogin } from '@/components/admin-login'
import { AdminDashboardHeader } from '@/components/admin/admin-dashboard-header'
import { AdminDashboardTabs } from '@/components/admin/admin-dashboard-tabs'
import { AdminDashboardContent } from '@/components/admin/admin-dashboard-content'
import { AdminLoadingScreen } from '@/components/admin/admin-loading-screen'
import { useAdminDashboard } from '@/hooks/use-admin-dashboard'

export default function AdminPage() {
  const {
    isAuthenticated,
    isLoading,
    activeTab,
    setActiveTab,
    handleLogin,
    handleLogout,
    tabs,
  } = useAdminDashboard()

  if (isLoading) {
    return <AdminLoadingScreen />
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />
  }

  return (
    <div className="relative min-h-screen bg-checkered p-8">
      <AdminDashboardHeader onLogout={handleLogout} />
      <AdminDashboardTabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />
      <AdminDashboardContent activeTab={activeTab} />
    </div>
  )
}
