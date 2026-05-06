import Link from 'next/link'
import {
  Camera,
  Check,
  Heart,
  Navigation,
  PenTool,
  Sparkles,
  Star,
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden p-4 font-sans">
      {/* Sunlight effect */}
      <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-3/4 w-3/4 rounded-full bg-white/50 blur-[100px]" />

      {/* Main Binder Container */}
      <div className="relative h-[750px] w-full max-w-[600px] translate-x-6 drop-shadow-[20px_20px_35px_rgba(0,0,0,0.18)] md:max-w-[700px] md:translate-x-12 flex">
        {/* Tabs (Sticking out left) */}
        <div className="absolute left-[-42px] top-[100px] z-0 flex flex-col gap-6">
          <Link
            href="/introduction"
            className="flex h-[100px] w-[50px] items-center justify-center rounded-l-xl border-l border-t border-b border-[#5a93c7] bg-[#6ca5d8] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.4),_0_4px_6px_rgba(0,0,0,0.1)] transition-transform hover:-translate-x-1"
          >
            <span className="rotate-[-90deg] text-xs font-bold tracking-widest text-white">PROFILE</span>
          </Link>
          <Link
            href="/works"
            className="ml-1 flex h-[100px] w-[50px] items-center justify-center rounded-l-xl border-l border-t border-b border-[#d4c6b7] bg-[#e8dbcc] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.4),_0_4px_6px_rgba(0,0,0,0.1)] transition-transform hover:-translate-x-1"
          >
            <span className="rotate-[-90deg] text-xs font-bold tracking-widest text-[#8c7861]">WORKS</span>
          </Link>
          <Link
            href="/commission"
            className="ml-2 flex h-[100px] w-[50px] items-center justify-center rounded-l-xl border-l border-t border-b border-[#4982b6] bg-[#5387b3] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.4),_0_4px_6px_rgba(0,0,0,0.1)] transition-transform hover:-translate-x-1"
          >
            <span className="rotate-[-90deg] text-[10px] font-bold tracking-widest text-white">COMMISSION</span>
          </Link>
        </div>

        {/* The Pen (Modhaus Company inspired) */}
        <div className="absolute left-[-60px] top-[140px] z-20 h-[360px] w-[26px] drop-shadow-[15px_15px_15px_rgba(0,0,0,0.25)]">
          {/* Pen Cap */}
          <div className="relative h-[65px] w-full rounded-t-xl border border-[#769bbf] bg-[#89aed4] shadow-[inset_3px_0_5px_rgba(255,255,255,0.4),inset_-3px_0_5px_rgba(0,0,0,0.1)]">
            <div className="absolute left-[5px] top-[15px] h-[40px] w-[5px] rounded-full bg-white/50" />
            {/* Clip */}
            <div className="absolute left-[-8px] top-[12px] h-[45px] w-[10px] rounded-l-full border border-[#b8c7cd] bg-[#d9e6eb] shadow-[-2px_2px_3px_rgba(0,0,0,0.2)]" />
          </div>
          {/* Pen Body */}
          <div className="relative flex h-[260px] w-full justify-center border-l-2 border-white/20 bg-[#5c8ab8] shadow-[inset_5px_0_10px_rgba(255,255,255,0.2),inset_-5px_0_10px_rgba(0,0,0,0.2)]">
            <div className="absolute bottom-0 left-[5px] top-0 w-[4px] bg-white/20 blur-[1px]" />
            <span className="absolute bottom-[50px] rotate-[-90deg] whitespace-nowrap text-[10px] font-bold tracking-[0.2em] text-[#1b3d5c] opacity-80">
              MANGO
            </span>
          </div>
          {/* Pen Tip */}
          <div
            className="relative ml-[3px] h-[35px] w-[20px] border border-[#d2a98f] bg-[#eccab5] shadow-inner"
            style={{ clipPath: 'polygon(0 0, 100% 0, 65% 100%, 35% 100%)' }}
          >
            <div className="absolute bottom-0 left-[7px] h-[8px] w-[6px] rounded-b-full bg-[#5c8ab8]" />
          </div>
        </div>

        {/* Binder Cover (Left Side Only visible) */}
        <div className="relative z-10 flex h-full w-full border-l-[6px] border-[#81b2cb] rounded-l-[1.8rem] rounded-r-lg bg-[#9fcce8] p-3 shadow-[inset_-10px_0_20px_rgba(0,0,0,0.15),_inset_4px_0_8px_rgba(255,255,255,0.6),_-5px_5px_15px_rgba(0,0,0,0.1)]">
          {/* Cover stitching */}
          <div className="pointer-events-none absolute inset-3 rounded-l-[1.4rem] rounded-r-md border-[1.5px] border-dashed border-[#81b2cb] opacity-50 mix-blend-multiply" />

          {/* Binder Page */}
          <div className="relative ml-2 h-full w-full overflow-hidden rounded-l-xl rounded-r-sm bg-[#f8fbff] shadow-[inset_15px_0_25px_rgba(0,0,0,0.06),_inset_-2px_0_5px_rgba(255,255,255,1)]">
            {/* Top/Bottom Checkered Borders */}
            <div
              className="pointer-events-none absolute top-0 h-[100px] w-full opacity-[0.35]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #a4cdec 25%, transparent 25%, transparent 75%, #a4cdec 75%, #a4cdec), repeating-linear-gradient(45deg, #a4cdec 25%, #f4f9fd 25%, #f4f9fd 75%, #a4cdec 75%, #a4cdec)',
                backgroundPosition: '0 0, 15px 15px',
                backgroundSize: '30px 30px',
              }}
            />
            <div className="absolute top-[100px] h-[6px] w-full bg-[#a4cdec] opacity-40 shadow-sm" />

            <div className="absolute bottom-[100px] h-[6px] w-full bg-[#a4cdec] opacity-40 shadow-sm" />
            <div
              className="pointer-events-none absolute bottom-0 h-[100px] w-full opacity-[0.35]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #a4cdec 25%, transparent 25%, transparent 75%, #a4cdec 75%, #a4cdec), repeating-linear-gradient(45deg, #a4cdec 25%, #f4f9fd 25%, #f4f9fd 75%, #a4cdec 75%, #a4cdec)',
                backgroundPosition: '0 0, 15px 15px',
                backgroundSize: '30px 30px',
              }}
            />

            {/* Date header */}
            <div className="absolute right-[40px] top-[30px] z-10 flex items-center gap-3">
              <span className="font-serif text-sm font-bold tracking-widest text-[#3f6585]">Date</span>
              <div className="h-[22px] w-[90px] rounded-full border border-white bg-[#dcecf5]/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
            </div>

            {/* Cross/Sparkle Stickers Backlayer */}
            <Star className="absolute left-[50px] top-[80px] h-8 w-8 rotate-12 fill-[#cee6f7] text-[#98c5e6] opacity-80 drop-shadow-sm" />
            <Heart className="absolute right-[110px] top-[220px] h-7 w-7 -rotate-12 fill-[#ffdcee] text-[#fcb7d6] opacity-80 drop-shadow-sm" />
            <svg width="24" height="24" viewBox="0 0 24 24" className="absolute left-[40px] top-[380px] drop-shadow-sm">
              <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" fill="#fff7b0" stroke="#f0d571" strokeWidth="1.5" />
            </svg>

            {/* Main Content Area */}
            <div className="absolute inset-0 z-20 flex flex-col px-6 pb-8 pt-[110px] sm:px-10">
              {/* Title Area */}
              <div className="relative mb-10 pl-2">
                <div className="flex flex-col">
                  <h1 className="mt-1 pl-12 text-center font-serif text-[2.2rem] font-bold italic text-[#457ba7] drop-shadow-[0_2px_2px_rgba(255,255,255,0.8)] md:text-[2.6rem]">
                    ✧ Diary Schedule ✧
                  </h1>
                </div>
                <div className="absolute right-4 top-10 rotate-[-15deg] opacity-70 mix-blend-multiply">
                  <svg width="30" height="30" viewBox="0 0 24 24">
                    <path d="M12 2L15 9L22 9L16 14L18 21L12 17L6 21L8 14L2 9L9 9L12 2Z" fill="#bbdefb" />
                  </svg>
                </div>
              </div>

              {/* Schedule / Links Bubbles */}
              <div className="mt-2 flex flex-col gap-[1.3rem]">
                {/* Bubble 1: Introduction */}
                <div className="relative pl-6">
                  <div className="absolute left-[-6px] top-[14px] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#b4d2ea] bg-[#356e9c] text-xs font-bold text-white shadow-[2px_3px_5px_rgba(0,0,0,0.2)]">
                    11AM
                  </div>
                  <Link
                    href="/introduction"
                    className="group block relative rounded-[1.2rem] rounded-tl-sm border border-[#b8d6ed] bg-gradient-to-b from-[#fdfdff] to-[#e4f1fa] p-3 shadow-[2px_4px_10px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-1"
                  >
                    <div className="absolute left-[-8px] top-4 h-0 w-0 border-y-[8px] border-y-transparent border-r-[10px] border-r-[#fdfdff]" />
                    <div className="rounded-xl border border-dashed border-[#97c0dc] bg-white/70 p-3">
                      <div className="mb-1.5 flex items-center gap-2">
                        <Navigation className="h-4 w-4 fill-[#d6eaf8] text-[#5e8fb8]" />
                        <span className="highlight-text text-lg font-extrabold text-[#20496d]">Introduction</span>
                      </div>
                      <p className="text-xs text-[#4d7392] sm:text-sm">
                        <span className="font-semibold text-[#305c82]">- 즐겁게 인사하기</span>, 반겨주기 |_-｡)
                    
                      </p>
                    </div>
                    {/* Decorative tick mark */}
                    <div className="absolute -bottom-2 right-4 rotate-12 text-[#9bbddd]">✔</div>
                  </Link>
                </div>

                {/* Bubble 2: Works */}
                <div className="relative mt-2 w-full max-w-[90%] self-end pr-6">
                  <div className="absolute right-[-6px] top-[14px] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#b4d2ea] bg-[#4e8cb8] text-xs font-bold text-white shadow-[2px_3px_5px_rgba(0,0,0,0.2)]">
                    4PM
                  </div>
                  <Link
                    href="/works"
                    className="group block relative rounded-[1.2rem] rounded-tr-sm border border-[#b8d6ed] bg-gradient-to-b from-[#fdfdff] to-[#e4f1fa] p-3 shadow-[2px_4px_10px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-1"
                  >
                    <div className="absolute right-[-8px] top-4 h-0 w-0 border-y-[8px] border-y-transparent border-l-[10px] border-l-[#fdfdff]" />
                    <div className="rounded-xl border border-dashed border-[#97c0dc] bg-white/70 p-3">
                      <div className="mb-1.5 flex items-center justify-start gap-2">
                        <Camera className="h-4 w-4 fill-[#d6eaf8] text-[#5e8fb8]" />
                        <span className="text-lg font-extrabold text-[#20496d]">Works &amp; Arts</span>
                      </div>
                      <p className="text-xs text-[#4d7392] sm:text-sm">
                        
                        <span className="rounded bg-[#d8f0fb] px-1 font-semibold text-[#305c82]">- 웹툰과{' '} 스토리</span>간편하게 감상하기 (*•؎ •)
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Bubble 3: Commission */}
                <div className="relative mb-4 mt-2 pl-6">
                  <div className="absolute left-[-6px] top-[14px] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#b4d2ea] bg-[#6ea6cc] text-xs font-bold text-white shadow-[2px_3px_5px_rgba(0,0,0,0.2)]">
                    8PM
                  </div>
                  <Link
                    href="/commission"
                    className="group block relative rounded-[1.2rem] rounded-tl-sm border border-[#b8d6ed] bg-gradient-to-b from-[#fdfdff] to-[#e4f1fa] p-3 shadow-[2px_4px_10px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-1"
                  >
                    <div className="absolute left-[-8px] top-4 h-0 w-0 border-y-[8px] border-y-transparent border-r-[10px] border-r-[#fdfdff]" />
                    <div className="rounded-xl border border-dashed border-[#97c0dc] bg-white/70 p-3">
                      <div className="mb-1.5 flex items-center gap-2">
                        <PenTool className="h-4 w-4 fill-[#d6eaf8] text-[#5e8fb8]" />
                        <span className="text-lg font-extrabold text-[#20496d]">Commission</span>
                      </div>
                      <p className="text-xs text-[#4d7392] sm:text-sm">
                        - 의뢰 방식 및 외주{' '}
                        <span className="rounded bg-[#bce0f8] px-1 font-semibold text-[#20496d]">일정</span>,
                        신청 메모 (՞ •̥㉦•̥՞)
                      </p>
                    </div>
                  </Link>
                  <svg width="20" height="20" viewBox="0 0 24 24" className="absolute -top-3 right-6 rotate-45 drop-shadow-sm">
                    <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" fill="#bae2fb" stroke="#7cb6de" strokeWidth="1" />
                  </svg>
                </div>
              </div>

              {/* Bottom Layout: Sticky Note & To-do Box */}
              <div className="relative z-30 mt-auto flex items-end justify-between gap-2 pb-4">
                {/* Grid Sticky Note (Note) */}
                <div
                  className="relative ml-2 flex aspect-square w-[150px] rotate-[-4deg] flex-col items-center rounded-[1px] bg-[#fcfdff] p-3 pb-8 shadow-[-2px_4px_10px_rgba(0,0,0,0.12)]"
                  style={{
                    backgroundImage:
                      'linear-gradient(#d8e8f5 1.5px, transparent 1.5px), linear-gradient(90deg, #d8e8f5 1.5px, transparent 1.5px)',
                    backgroundSize: '15px 15px',
                  }}
                >
                  {/* Masking tape top left corner */}
                  <div className="absolute -top-3 left-4 h-[22px] w-[70px] -skew-x-[15deg] rotate-[-5deg] bg-[#6ea1cf] opacity-[0.85] shadow-sm transform">
                    <div
                      className="h-full w-full opacity-40 mix-blend-overlay"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(45deg, white, white 2px, transparent 2px, transparent 5px)',
                      }}
                    />
                    <div
                      className="absolute bottom-0 right-[-4px] top-0 w-[4px] bg-[#6ea1cf] opacity-80"
                      style={{ clipPath: 'polygon(0 0, 100% 20%, 0 40%, 100% 60%, 0 80%, 100% 100%)' }}
                    />
                    <div
                      className="absolute bottom-0 left-[-4px] top-0 w-[4px] bg-[#6ea1cf] opacity-80"
                      style={{ clipPath: 'polygon(100% 0, 0 20%, 100% 40%, 0 60%, 100% 80%, 0 100%)' }}
                    />
                  </div>

                  {/* Note Label */}
                  <div className="mt-2 rounded-full border-2 border-[#81a6c9] bg-white px-4 py-0.5 text-xs font-bold tracking-widest text-[#4d7ca3] uppercase shadow-sm">
                    Note
                  </div>

                  {/* Paper Boat Sticker */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-90">
                    <svg
                      width="45"
                      height="30"
                      viewBox="0 0 40 30"
                      fill="none"
                      style={{ filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.1))' }}
                    >
                      <path d="M5 25L20 5L35 25H5Z" fill="white" stroke="#7aa1c4" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M20 5V25" stroke="#7aa1c4" strokeWidth="2" />
                      <path d="M20 25L12 18H28L20 25Z" fill="#e2edf7" stroke="#7aa1c4" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* Tiny flower stickers */}
                  <div className="absolute left-[10%] top-[40%] text-sm text-[#8bb6da] rotate-12 drop-shadow-sm">✿</div>
                  <div className="absolute right-[15%] top-[30%] text-xs text-[#8bb6da] -rotate-12 drop-shadow-sm">✿</div>
                  <div className="absolute bottom-6 left-2 text-sm text-[#8bb6da] rotate-45 drop-shadow-sm">✿</div>

                  {/* Folded corner bottom right */}
                  <div
                    className="absolute bottom-0 right-0 h-[20px] w-[20px] bg-gradient-to-tl from-[#cee1f0] to-[#f4f8fb] shadow-[-2px_-2px_4px_rgba(0,0,0,0.08)]"
                    style={{ clipPath: 'polygon(100% 0, 0 100%, 0 0)' }}
                  />
                </div>

                {/* To-do List Element */}
                <div className="relative mr-2 w-[160px] rotate-[2deg] rounded-2xl border-[1.5px] border-white/60 bg-[#89b8df]/95 p-4 pt-3 pb-5 backdrop-blur-md shadow-[2px_5px_15px_rgba(0,0,0,0.15)]">
                  <div className="mb-2.5 text-center text-base font-black tracking-wide text-[#1f4a6c] drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]">
                    To do list
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 rounded-md border border-white/60 bg-white/70 px-2 py-1 shadow-inner">
                      <Check size={14} className="stroke-[3px] font-bold text-[#3c6b97]" />
                      <span className="text-xs font-bold text-[#3c6b97] line-through decoration-[1.5px]">schedule</span>
                      <span className="ml-auto rounded bg-[#aacbe8] px-1 text-[9px] font-bold text-[#fff]">+</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-md border border-white/60 bg-[#f0f6fb]/80 px-2 py-1 shadow-inner">
                      <div className="h-3.5 w-3.5 rounded-full bg-[#d6e8f6] shadow-[inset_1px_2px_3px_rgba(0,0,0,0.15)]" />
                      <span className="text-xs font-bold text-[#628bac]">album</span>
                      <span className="ml-auto rounded bg-[#aacbe8] px-1 text-[9px] font-bold text-[#fff]">+</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-md border border-white/60 bg-[#f0f6fb]/80 px-2 py-1 shadow-inner">
                      <div className="h-3.5 w-3.5 rounded-full bg-[#d6e8f6] shadow-[inset_1px_2px_3px_rgba(0,0,0,0.15)]" />
                      <span className="text-xs font-bold text-[#628bac]">unforgiven</span>
                      <span className="ml-auto rounded bg-[#aacbe8] px-1 text-[9px] font-bold text-[#fff]">+</span>
                    </div>
                  </div>

                  {/* 4 point Star below To do list */}
                  <svg width="24" height="24" viewBox="0 0 24 24" className="absolute -bottom-2 -left-3 rotate-12 drop-shadow-md">
                    <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" fill="#fff7b0" stroke="#f0d571" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Binder Rings - Right Edge of the page */}
          <div className="absolute right-[-12px] top-[150px] z-40 flex flex-col gap-[35px] drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)]">
            {/* Top 3 Rings */}
            {[0, 1, 2].map((i) => (
              <div key={`ring-top-${i}`} className="relative flex h-[16px] items-center">
                {/* Hole on page */}
                <div className="absolute left-[-16px] h-[20px] w-[20px] rounded-full bg-[#1a3854] shadow-[inset_2px_4px_6px_rgba(0,0,0,0.6)]" />
                {/* Metallic Ring */}
                <div className="relative z-10 h-[14px] w-[38px] rounded-r-full border-[1.5px] border-[#999] bg-gradient-to-b from-[#e6e6e6] via-[#fafafa] to-[#888888] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.2),_inset_0_2px_3px_rgba(255,255,255,0.8)]" />
              </div>
            ))}
          </div>

          <div className="absolute right-[-12px] bottom-[150px] z-40 flex flex-col gap-[35px] drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)]">
            {/* Bottom 3 Rings */}
            {[0, 1, 2].map((i) => (
              <div key={`ring-bottom-${i}`} className="relative flex h-[16px] items-center">
                <div className="absolute left-[-16px] h-[20px] w-[20px] rounded-full bg-[#1a3854] shadow-[inset_2px_4px_6px_rgba(0,0,0,0.6)]" />
                <div className="relative z-10 h-[14px] w-[38px] rounded-r-full border-[1.5px] border-[#999] bg-gradient-to-b from-[#e6e6e6] via-[#fafafa] to-[#888888] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.2),_inset_0_2px_3px_rgba(255,255,255,0.8)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
