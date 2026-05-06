import { ProfileCard } from '@/components/profile-card'
import { AIChatbot } from '@/components/ai-chatbot'
import { Sparkles, Star } from 'lucide-react'

export default function IntroductionPage() {
  return (
    <div className="relative min-h-screen bg-checkered p-8">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sparkle absolute left-[5%] top-[10%]">
          <Star className="h-4 w-4 fill-primary/30 text-primary/30" />
        </div>
        <div className="sparkle absolute right-[10%] top-[20%] [animation-delay:0.7s]">
          <Star className="h-3 w-3 fill-accent/40 text-accent/40" />
        </div>
        <div className="sparkle absolute left-[15%] bottom-[25%] [animation-delay:0.3s]">
          <Star className="h-5 w-5 fill-secondary/30 text-secondary/30" />
        </div>
        
        <div className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-32 top-1/2 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">소개</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-foreground">page mango</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          포트폴리오{'  '}와 
          커미션 신청용{'  '} 
          홈페이지 입니다. 둘러 보고 가시면 꽤 즐거우실 수도... ꙳⸌♡⸍꙳
        </p>
      </div>

      {/* Profile Card */}
      <div className="relative mx-auto max-w-2xl">
        <ProfileCard />
      </div>

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
