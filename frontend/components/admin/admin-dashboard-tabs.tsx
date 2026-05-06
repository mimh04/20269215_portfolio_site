import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'
import type { AdminTabType } from '@/hooks/use-admin-dashboard'

interface AdminDashboardTabsProps {
  tabs: Array<{
    id: AdminTabType
    label: string
    icon: LucideIcon
  }>
  activeTab: AdminTabType
  onChangeTab: (tab: AdminTabType) => void
}

export function AdminDashboardTabs({ tabs, activeTab, onChangeTab }: AdminDashboardTabsProps) {
  return (
    <div className="relative mb-6 flex gap-2 border-b border-border/50 pb-4">
      {tabs.map((tab) => {
        const Icon = tab.icon
        return (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'ghost'}
            onClick={() => onChangeTab(tab.id)}
            className={cn('gap-2 rounded-xl', activeTab === tab.id && 'bg-primary text-primary-foreground')}
          >
            <Icon className="h-4 w-4" />
            {tab.label}
          </Button>
        )
      })}
    </div>
  )
}
