'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Home } from 'lucide-react'

const SidebarNav = dynamic(
  () => import('./sidebar-nav').then((module) => module.SidebarNav),
  {
    ssr: false,
    loading: () => (
      <aside
        aria-hidden="true"
        className="hidden h-screen w-64 flex-shrink-0 border-r border-sidebar-border bg-sidebar lg:block"
      />
    ),
  }
)

const CustomCursor = dynamic(
  () => import('./custom-cursor').then((module) => module.CustomCursor),
  {
    ssr: false,
  }
)

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdminRoute = pathname.startsWith('/admin')
  const isHomeRoute = pathname === '/'

  return (
    <div className="flex min-h-screen">
      <CustomCursor />
      {!isAdminRoute && <SidebarNav />}
      <main className="relative flex-1 overflow-y-auto bg-background flex flex-col">
        {isHomeRoute && (
          <>
            <div className="absolute inset-0 z-0 bg-[#e4f1fa]" />
            <div 
              className="absolute inset-0 z-0 opacity-45 pointer-events-none"
              style={{
                backgroundImage: "url('/images/main-bg-horizontal.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </>
        )}

        {/* 카테고리 진입 시 홈으로 돌아가기 가능한 상단바 */}
        {pathname !== '/' && (
          <header className="sticky top-0 z-10 flex h-14 items-center border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Home className="h-4 w-4" />
              <span>홈으로 돌아가기</span>
            </Link>
          </header>
        )}
        <div className="relative z-10 flex-1 p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
