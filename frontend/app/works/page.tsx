import Link from 'next/link'
import { BookOpen, FileText, ArrowRight, Star } from 'lucide-react'
import { ArtCategoryCover } from '@/components/art-category-cover'

export default function WorksPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute left-[8%] top-[15%]">
          <Star className="h-4 w-4 fill-primary/30 text-primary/30" />
        </div>
        <div className="sparkle absolute right-[12%] top-[25%] [animation-delay:0.5s]">
          <Star className="h-3 w-3 fill-secondary/40 text-secondary/40" />
        </div>
        <div className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <BookOpen className="h-4 w-4 text-secondary-foreground" />
          <span className="text-sm font-medium text-foreground">작품</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">작품 갤러리</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          웹툰과 스토리 기반 작품들을 만나보세요.
        </p>
      </div>

      {/* Category Cards */}
      <div className="relative mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {/* Webtoon Card */}
        <Link
          href="/works/webtoon"
          className="group relative overflow-hidden rounded-3xl border border-border/50 bg-white/70 p-8 shadow-sm backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.02]"
        >
          <ArtCategoryCover
            category="webtoon"
            alt="웹툰 카테고리 커버"
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/90" />

          <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 transition-colors group-hover:bg-primary/30">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="relative z-10 mb-2 text-2xl font-bold text-card-foreground">웹툰</h2>
          <p className="relative z-10 mb-4 text-muted-foreground">
            독특한 아트 스타일로 그려낸 디지털 코믹과 비주얼 스토리텔링
          </p>
          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-primary-foreground">
            갤러리 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>

        {/* Story Card */}
        <Link
          href="/works/story"
          className="group relative overflow-hidden rounded-3xl border border-border/50 bg-white/70 p-8 shadow-sm backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.02]"
        >
          <ArtCategoryCover
            category="story"
            alt="스토리 카테고리 커버"
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/90" />

          <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/50 transition-colors group-hover:bg-secondary/70">
            <FileText className="h-8 w-8 text-secondary-foreground" />
          </div>
          <h2 className="relative z-10 mb-2 text-2xl font-bold text-card-foreground">스토리</h2>
          <p className="relative z-10 mb-4 text-muted-foreground">
            글과 그림이 어우러진 내러티브와 일러스트 스토리 컨셉
          </p>
          <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-secondary-foreground">
            갤러리 보기
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </div>
  )
}
