'use client'

import type { GalleryItem, Profile, CommissionInquiry } from './types'

const STORAGE_KEYS = {
  PROFILE: 'artist-portfolio-profile',
  GALLERY: 'artist-portfolio-gallery',
  INQUIRIES: 'artist-portfolio-inquiries',
  ADMIN_AUTH: 'artist-portfolio-admin-auth',
}

// Profile storage
export function getProfile(): Profile | null {
  if (typeof window === 'undefined') return null
  const data = localStorage.getItem(STORAGE_KEYS.PROFILE)
  return data ? JSON.parse(data) : null
}

export function saveProfile(profile: Profile): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile))
}

// Gallery storage
export function getGalleryItems(category?: string): GalleryItem[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(STORAGE_KEYS.GALLERY)
  const items: GalleryItem[] = data ? JSON.parse(data) : []
  if (category) {
    return items.filter(item => item.category === category)
  }
  return items
}

export function saveGalleryItem(item: GalleryItem): void {
  if (typeof window === 'undefined') return
  const items = getGalleryItems()
  const existingIndex = items.findIndex(i => i.id === item.id)
  if (existingIndex >= 0) {
    items[existingIndex] = item
  } else {
    items.push(item)
  }
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(items))
}

export function deleteGalleryItem(id: string): void {
  if (typeof window === 'undefined') return
  const items = getGalleryItems().filter(item => item.id !== id)
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(items))
}

// Commission inquiries storage
export function getInquiries(): CommissionInquiry[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES)
  return data ? JSON.parse(data) : []
}

export function saveInquiry(inquiry: CommissionInquiry): void {
  if (typeof window === 'undefined') return
  const inquiries = getInquiries()
  const existingIndex = inquiries.findIndex(i => i.id === inquiry.id)
  if (existingIndex >= 0) {
    inquiries[existingIndex] = inquiry
  } else {
    inquiries.push(inquiry)
  }
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries))
}

export function deleteInquiry(id: string): void {
  if (typeof window === 'undefined') return
  const inquiries = getInquiries().filter(i => i.id !== id)
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries))
}

// Admin authentication
const ADMIN_PASSWORD = '1234'

export function checkAdminAuth(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true'
}

export function loginAdmin(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true')
    return true
  }
  return false
}

export function logoutAdmin(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH)
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}
