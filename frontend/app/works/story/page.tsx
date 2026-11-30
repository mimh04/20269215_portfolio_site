import { LazyGalleryGrid } from '@/components/lazy-gallery-grid'
import { FileText, Star } from 'lucide-react'

export default function StoryPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute left-[8%] top-[12%]">
          <Star className="h-4 w-4 fill-secondary/40 text-secondary/40" />
        </div>
        <div className="absolute -left-32 top-1/3 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <FileText className="h-4 w-4 text-secondary-foreground" />
          <span className="text-sm font-medium text-foreground">오리지널 기획안</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">오리지널 기획안</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          직접 기획한 이야기와 세계관, 시각 자료를 소개합니다.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="relative">
        <LazyGalleryGrid
          category="story" 
          emptyMessage="아직 작품이 없습니다. 곧 업데이트될 예정이에요!" 
        />
      </div>
    </div>
  )
}
