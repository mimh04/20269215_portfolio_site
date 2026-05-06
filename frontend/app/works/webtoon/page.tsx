import { LazyGalleryGrid } from '@/components/lazy-gallery-grid'
import { BookOpen, Star } from 'lucide-react'

export default function WebtoonPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute right-[10%] top-[10%]">
          <Star className="h-4 w-4 fill-primary/30 text-primary/30" />
        </div>
        <div className="absolute -right-32 top-1/3 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <BookOpen className="h-4 w-4 text-primary-foreground" />
          <span className="text-sm font-medium text-foreground">웹툰</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">웹툰</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          : ̗̀ ♡ˎˊ: 썸네일과 제목 : ̗̀ ♡ˎˊ:
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="relative">
        <LazyGalleryGrid
          category="webtoon" 
          emptyMessage="아직 작품이 없습니다. 곧 업데이트될 예정이에요!" 
        />
      </div>
    </div>
  )
}
