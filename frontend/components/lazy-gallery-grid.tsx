'use client'

import dynamic from 'next/dynamic'
import type { GalleryItem } from '@/lib/types'

type GalleryCategory = GalleryItem['category']

interface LazyGalleryGridProps {
  category: GalleryCategory | GalleryCategory[]
  emptyMessage?: string
}

const GalleryGrid = dynamic(
  () => import('./gallery-grid').then((module) => module.GalleryGrid),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl border border-border/50 bg-white/70 p-6 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
        갤러리를 불러오는 중입니다...
      </div>
    ),
  }
)

export function LazyGalleryGrid({ category, emptyMessage }: LazyGalleryGridProps) {
  return <GalleryGrid category={category} emptyMessage={emptyMessage} />
}