import { LazyGalleryGrid } from '@/components/lazy-gallery-grid'
import { Palette, Star } from 'lucide-react'

export default function LDPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute right-[12%] top-[15%]">
          <Star className="h-4 w-4 fill-accent/40 text-accent/40" />
        </div>
        <div className="absolute -right-32 top-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <Palette className="h-4 w-4 text-accent-foreground" />
          <span className="text-sm font-medium text-foreground">LD</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">LD 일러스트</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          ⛧彡 개인 작업물 - LD 일러스트 ミ⛧

        </p>
      </div>

      {/* Gallery Grid */}
      <div className="relative">
        <LazyGalleryGrid
          category="ld" 
          emptyMessage="아직 작품이 없습니다. 곧 업데이트될 예정이에요!" 
        />
      </div>
    </div>
  )
}
