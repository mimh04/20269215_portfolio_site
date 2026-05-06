import Link from 'next/link'
import { Palette, Sparkles, ArrowRight, Star } from 'lucide-react'
import { ArtCategoryCover } from '@/components/art-category-cover'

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
          개인 작업물 - LD 일러스트
        </p>
      </div>

      {/* Category Cards */}
      <div className="relative mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {/* LD Card */}
        <Link
          href="/illustrations/ld"
          className="group relative overflow-hidden rounded-3xl border border-border/50 bg-white/70 p-8 shadow-sm backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.02]"
        >
          <ArtCategoryCover
            category="ld"
            alt="LD 카테고리 커버"
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/90" />

          <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/30 transition-colors group-hover:bg-accent/50">
            <Palette className="h-8 w-8 text-accent-foreground" />
          </div>
          <h2 className="relative z-10 mb-2 text-2xl font-bold text-card-foreground">LD 일러스트</h2>
          <p className="relative z-10 mb-4 text-muted-foreground">
            섬세한 디테일과 완전한 구도를 갖춘 대형 일러스트
          </p>
          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-accent-foreground">
            갤러리 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>

        {/* SD Card */}
        <Link
          href="/illustrations/sd"
          className="group relative overflow-hidden rounded-3xl border border-border/50 bg-white/70 p-8 shadow-sm backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.02]"
        >
          <ArtCategoryCover
            category="sd"
            alt="SD 카테고리 커버"
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/90" />

          <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 transition-colors group-hover:bg-primary/30">
            <Sparkles className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="relative z-10 mb-2 text-2xl font-bold text-card-foreground">SD 일러스트</h2>
          <p className="relative z-10 mb-4 text-muted-foreground">
            캐릭터 디자인, 스케치, 소형 일러스트 작품들
          </p>
          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-primary-foreground">
            갤러리 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </div>
  )
}
