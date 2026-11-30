'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, Settings } from 'lucide-react'
import { navigationItems } from '@/lib/types'
import { cn } from '@/lib/utils'

export function SidebarNav() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>(['작품', '일러스트'])

  const toggleExpand = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    )
  }

  const isActive = (href: string) => {
    if (href === '/introduction' && pathname === '/') return true
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <aside className="hidden h-screen w-64 flex-shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      {/* Logo / Title */}
      <Link href="/" className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5 hover:bg-sidebar-accent/50 transition-colors cursor-pointer">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/30 p-1">
          <Image
            src="/images/new-lemon-cursor.webp"
            alt="Logo"
            width={40}
            height={40}
            className="rounded-full object-contain bg-white"
          />
        </div>
        <div>
          <h1 className="font-bold text-sidebar-foreground">Yoon Mango</h1>
          <p className="text-xs text-muted-foreground">아티스트 포트폴리오</p>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-4">
        <ul className="space-y-1">
          {navigationItems.map(item => (
            <li key={item.label}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleExpand(item.label)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all',
                      isActive(item.href)
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        expandedItems.includes(item.label) && 'rotate-180'
                      )}
                    />
                  </button>
                  {expandedItems.includes(item.label) && (
                    <ul className="ml-4 mt-1 space-y-1 border-l-2 border-primary/30 pl-3">
                      {item.children.map(child => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            className={cn(
                              'block rounded-lg px-4 py-2.5 text-sm transition-all',
                              isActive(child.href)
                                ? 'bg-primary/20 font-medium text-[#20496d]'
                                : 'text-[#2a5075] opacity-80 hover:bg-sidebar-accent/50 hover:opacity-100'
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all',
                    isActive(item.href)
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Admin Link */}
      <div className="border-t border-sidebar-border px-4 py-4">
        <Link
          href="/admin"
          className={cn(
            'flex items-center gap-2 rounded-xl px-4 py-3 text-sm transition-all',
            pathname.startsWith('/admin')
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
          )}
        >
          <Settings className="h-4 w-4" />
          관리자
        </Link>
      </div>
    </aside>
  )
}
