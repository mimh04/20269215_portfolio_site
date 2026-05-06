import Image from 'next/image'
import { LogOut, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdminDashboardHeaderProps {
  onLogout: () => void
}

export function AdminDashboardHeader({ onLogout }: AdminDashboardHeaderProps) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute right-[10%] top-[10%]">
          <Star className="h-4 w-4 fill-primary/30 text-primary/30" />
        </div>
        <div className="absolute -right-32 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-primary/20">
            <Image
              src="/images/new-lemon-cursor.webp"
              alt="관리자"
              width={40}
              height={40}
              className="rounded-lg object-contain"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">관리자 대시보드</h1>
            <p className="text-sm text-muted-foreground">포트폴리오 콘텐츠 관리</p>
          </div>
        </div>
        <Button variant="outline" onClick={onLogout} className="rounded-xl">
          <LogOut className="mr-2 h-4 w-4" />
          로그아웃
        </Button>
      </div>
    </>
  )
}
