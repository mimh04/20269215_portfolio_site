'use client'

import dynamic from 'next/dynamic'

const CommissionForm = dynamic(
  () => import('./commission-form').then((module) => module.CommissionForm),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl border border-border/50 bg-white/70 p-6 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
        커미션 폼을 불러오는 중입니다...
      </div>
    ),
  }
)

export function LazyCommissionForm() {
  return <CommissionForm />
}