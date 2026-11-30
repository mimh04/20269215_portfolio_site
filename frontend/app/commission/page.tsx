import { LazyCommissionForm } from '@/components/lazy-commission-form'
import { Mail, Clock, CheckCircle, Star } from 'lucide-react'

export default function CommissionPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute left-[5%] top-[10%]">
          <Star className="h-4 w-4 fill-primary/30 text-primary/30" />
        </div>
        <div className="sparkle absolute right-[8%] top-[20%] [animation-delay:0.5s]">
          <Star className="h-3 w-3 fill-accent/40 text-accent/40" />
        </div>
        <div className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <Mail className="h-4 w-4 text-primary-foreground" />
          <span className="text-sm font-medium text-foreground">커미션/작업 문의</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">커미션/작업 문의</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          ୨୧ 간편 신청 ୨୧ ིྀ
        </p>
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Info Cards */}
          <div className="space-y-4 lg:col-span-1">
            <div className="rounded-2xl border border-border/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                <Clock className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-card-foreground">답변 시간</h3>
              <p className="text-sm text-muted-foreground">
                보통 1-3일 이내에 답변 드립니다.
              </p>
            </div>

            <div className="rounded-2xl border border-border/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50">
                <CheckCircle className="h-5 w-5 text-secondary-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-card-foreground">진행 과정</h3>
              <p className="text-sm text-muted-foreground">
                검토 후 이메일 또는 채팅을 통해 상세 내용을 논의합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-border/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/30">
                <Mail className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-card-foreground">문의</h3>
              <p className="text-sm text-muted-foreground">
                급한 문의는 소개 페이지의 챗봇을 이용해 주세요.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm lg:col-span-2">
            <h2 className="mb-6 text-xl font-semibold text-card-foreground">문의 양식</h2>
            <LazyCommissionForm />
          </div>
        </div>
      </div>
    </div>
  )
}
