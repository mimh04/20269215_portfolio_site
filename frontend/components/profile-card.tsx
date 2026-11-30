'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getProfile } from '@/lib/storage'
import type { Profile } from '@/lib/types'
import { User } from 'lucide-react'

const DEFAULT_PROFILE: Profile = {
  name: 'Yoon Mango',
  bio: '',
  avatar: '',
  contact: '',
  email: '',
  socialLinks: [],
}

export function ProfileCard() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE)

  useEffect(() => {
    const savedProfile = getProfile()
    if (savedProfile) {
      setProfile(savedProfile)
    }
  }, [])

  return (
    <div className="flex flex-col items-center rounded-3xl border border-border/50 bg-white/70 p-8 text-center shadow-lg backdrop-blur-sm">
      {/* Avatar */}
      <div className="relative mb-6">
        <div className="absolute -inset-2 rounded-full bg-primary/20 blur-lg" />
        <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-primary/10 shadow-md">
          {profile.avatar ? (
            <img
              src={`/api/file?pathname=${encodeURIComponent(profile.avatar)}`}
              alt={profile.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src="/images/new-lemon-cursor.webp"
              alt={profile.name}
              width={128}
              height={128}
              className="h-full w-full object-contain bg-white"
            />
          )}
        </div>
      </div>

      {/* Name */}
      <h2 className="mb-2 text-2xl font-bold text-card-foreground">{profile.name}</h2>

      {/* Bio */}
      {profile.bio.trim() && (
        <div className="mb-6 w-full rounded-2xl bg-primary/5 p-5 text-left">
          <h3 className="mb-2 font-semibold text-card-foreground">추가 소개</h3>
          <p className="leading-relaxed text-muted-foreground whitespace-pre-wrap">{profile.bio}</p>
        </div>
      )}

      <div className="grid w-full gap-3 text-left sm:grid-cols-3">
        <section className="rounded-2xl bg-white/70 p-4">
          <h3 className="mb-2 text-sm font-semibold text-card-foreground">연락처</h3>
          {profile.contact?.trim() ? (
            <p className="break-words text-sm text-muted-foreground">{profile.contact}</p>
          ) : (
            <p className="text-sm text-muted-foreground">등록된 연락처가 없습니다.</p>
          )}
        </section>
        <section className="rounded-2xl bg-white/70 p-4">
          <h3 className="mb-2 text-sm font-semibold text-card-foreground">이메일</h3>
          {profile.email?.trim() ? (
            <a className="break-words text-sm text-primary-foreground hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          ) : (
            <p className="text-sm text-muted-foreground">등록된 이메일이 없습니다.</p>
          )}
        </section>
        <section className="rounded-2xl bg-white/70 p-4">
          <h3 className="mb-2 text-sm font-semibold text-card-foreground">SNS</h3>
          {profile.socialLinks.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/20 px-3 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/30 hover:shadow-md"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">등록된 SNS가 없습니다.</p>
          )}
        </section>
      </div>
    </div>
  )
}
