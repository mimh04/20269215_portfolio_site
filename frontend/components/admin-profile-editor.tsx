'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Upload, Plus, Trash2, Loader2, User } from 'lucide-react'
import { toast } from 'sonner'
import { getProfile, saveProfile } from '@/lib/storage'
import type { Profile } from '@/lib/types'

const DEFAULT_PROFILE: Profile = {
  name: 'Artist Name',
  bio: 'Welcome to my creative portfolio!',
  avatar: '',
  contact: '',
  email: '',
  socialLinks: [],
}

export function AdminProfileEditor() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const saved = getProfile()
    if (saved) setProfile({ ...DEFAULT_PROFILE, ...saved })
  }, [])

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Upload failed')

      const { pathname } = await response.json()
      setProfile((p) => ({ ...p, avatar: pathname }))
      toast.success('Avatar uploaded!')
    } catch {
      toast.error('Failed to upload avatar')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const addSocialLink = () => {
    setProfile((p) => ({
      ...p,
      socialLinks: [...p.socialLinks, { platform: '', url: '' }],
    }))
  }

  const updateSocialLink = (index: number, field: 'platform' | 'url', value: string) => {
    setProfile((p) => ({
      ...p,
      socialLinks: p.socialLinks.map((link, i) =>
        i === index ? { ...link, [field]: value } : link
      ),
    }))
  }

  const removeSocialLink = (index: number) => {
    setProfile((p) => ({
      ...p,
      socialLinks: p.socialLinks.filter((_, i) => i !== index),
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      saveProfile(profile)
      toast.success('Profile saved!')
    } catch {
      toast.error('Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-card-foreground">Profile Settings</h2>

      <div className="rounded-xl border border-border bg-muted/30 p-6">
        {/* Avatar */}
        <div className="mb-6 flex items-center gap-6">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-primary/20">
              {profile.avatar ? (
                <img
                  src={`/api/file?pathname=${encodeURIComponent(profile.avatar)}`}
                  alt="Avatar"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-12 w-12 text-primary" />
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
              id="avatar-upload"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
            </label>
          </div>
          <div>
            <h3 className="font-medium text-card-foreground">Profile Photo</h3>
            <p className="text-sm text-muted-foreground">Click the button to upload a new photo</p>
          </div>
        </div>

        {/* Name */}
        <div className="mb-4 space-y-2">
          <Label>Display Name</Label>
          <Input
            value={profile.name}
            onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
            placeholder="Your name"
          />
        </div>

        {/* Bio */}
        <div className="mb-6 space-y-2">
          <Label>추가 소개 / 개인 멘트</Label>
          <Textarea
            value={profile.bio}
            onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
            placeholder="방문자에게 전하고 싶은 이야기를 적어 주세요."
            rows={4}
          />
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>연락처</Label>
            <Input
              value={profile.contact ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, contact: e.target.value }))}
              placeholder="연락 가능한 전화번호 또는 메신저"
            />
          </div>
          <div className="space-y-2">
            <Label>이메일</Label>
            <Input
              type="email"
              value={profile.email ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
              placeholder="name@example.com"
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <Label>SNS</Label>
            <Button variant="outline" size="sm" onClick={addSocialLink}>
              <Plus className="mr-1 h-4 w-4" />
              Add Link
            </Button>
          </div>
          <div className="space-y-3">
            {profile.socialLinks.length === 0 ? (
              <p className="text-sm text-muted-foreground">등록된 SNS가 없습니다.</p>
            ) : (
              profile.socialLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={link.platform}
                    onChange={(e) => updateSocialLink(index, 'platform', e.target.value)}
                    placeholder="플랫폼 (예: Instagram)"
                    className="w-32"
                  />
                  <Input
                    value={link.url}
                    onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                    placeholder="URL"
                    className="flex-1"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => removeSocialLink(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Profile'
          )}
        </Button>
      </div>
    </div>
  )
}
