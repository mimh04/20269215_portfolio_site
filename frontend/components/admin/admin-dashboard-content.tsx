import dynamic from 'next/dynamic'
import type { AdminTabType } from '@/hooks/use-admin-dashboard'

const AdminGalleryManager = dynamic(
  () => import('@/components/admin-gallery-manager').then((module) => module.AdminGalleryManager),
  {
    loading: () => <div className="py-12 text-center text-muted-foreground">갤러리를 불러오는 중입니다...</div>,
  }
)

const AdminProfileEditor = dynamic(
  () => import('@/components/admin-profile-editor').then((module) => module.AdminProfileEditor),
  {
    loading: () => <div className="py-12 text-center text-muted-foreground">프로필을 불러오는 중입니다...</div>,
  }
)

const AdminInquiryManager = dynamic(
  () => import('@/components/admin-inquiry-manager').then((module) => module.AdminInquiryManager),
  {
    loading: () => <div className="py-12 text-center text-muted-foreground">문의 목록을 불러오는 중입니다...</div>,
  }
)

interface AdminDashboardContentProps {
  activeTab: AdminTabType
}

export function AdminDashboardContent({ activeTab }: AdminDashboardContentProps) {
  return (
    <div className="relative rounded-3xl border border-border/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
      {activeTab === 'gallery' && <AdminGalleryManager />}
      {activeTab === 'profile' && <AdminProfileEditor />}
      {activeTab === 'inquiries' && <AdminInquiryManager />}
    </div>
  )
}
