import { Palette, Star } from 'lucide-react'
import { LazyGalleryGrid } from '@/components/lazy-gallery-grid'

export default function IllustrationsPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute left-[12%] top-[18%]">
          <Star className="h-4 w-4 fill-accent/40 text-accent/40" />
        </div>
        <div className="sparkle absolute right-[15%] top-[30%] [animation-delay:0.6s]">
          <Star className="h-3 w-3 fill-primary/30 text-primary/30" />
        </div>
        <div className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <Palette className="h-4 w-4 text-accent-foreground" />
          <span className="text-sm font-medium text-foreground">일러스트</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">일러스트 갤러리</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          LD와 SD 개인 작업물을 한곳에서 만나보세요.
        </p>
      </div>

      <div className="relative">
        <LazyGalleryGrid
          category={['ld', 'sd']}
          emptyMessage="아직 일러스트가 없습니다. 곧 업데이트될 예정이에요!"
        />
      </div>
    </div>
  )
}
