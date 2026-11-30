'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { getGalleryItems } from '@/lib/storage'
import { buildArtImageToken, resolveGalleryImageUrl } from '@/lib/image-url'
import type { GalleryItem } from '@/lib/types'
import { ImageModal } from './image-modal'

interface GalleryGridProps {
  category: GalleryItem['category'] | GalleryItem['category'][]
  emptyMessage?: string
}

interface ArtsApiItem {
  relativePath: string
  title: string
  updatedAt: string
}

const CATEGORY_DESCRIPTIONS: Record<GalleryItem['category'], string> = {
  webtoon: 'src/arts 폴더에서 불러온 웹툰 아트워크',
  story: 'src/arts 폴더에서 불러온 오리지널 기획안',
  storyboard: 'src/arts 폴더에서 불러온 콘티',
  ld: 'src/arts 폴더에서 불러온 LD 일러스트',
  sd: 'src/arts 폴더에서 불러온 SD 일러스트',
}

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  webtoon: '웹툰',
  story: '오리지널 기획안',
  storyboard: '콘티',
  ld: 'LD',
  sd: 'SD',
}

export function GalleryGrid({ category, emptyMessage = '아직 작품이 없습니다.' }: GalleryGridProps) {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    let isMounted = true

    const loadItems = async () => {
      const categories = Array.isArray(category) ? category : [category]
      const localItems = getGalleryItems().filter((item) => categories.includes(item.category))
      let artsItems: GalleryItem[] = []

      try {
        const categoryItems = await Promise.all(
          categories.map(async (currentCategory) => {
            const response = await fetch(`/api/arts?category=${currentCategory}`, { cache: 'no-store' })
            if (!response.ok) {
              throw new Error(`Failed to load ${currentCategory} arts`)
            }

            const data = (await response.json()) as { items?: ArtsApiItem[] }
            const serverItems = Array.isArray(data.items) ? data.items : []

            return serverItems.map((item) => ({
              id: `arts-${item.relativePath}`,
              title: item.title,
              description: CATEGORY_DESCRIPTIONS[currentCategory],
              images: [buildArtImageToken(item.relativePath)],
              category: currentCategory,
              createdAt: item.updatedAt,
              updatedAt: item.updatedAt,
            }))
          })
        )
        artsItems = categoryItems.flat()
      } catch (error) {
        console.error('Failed to load arts assets:', error)
      }

      if (!isMounted) {
        return
      }

      const mergedItems = [...localItems, ...artsItems].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )

      setItems(mergedItems)
    }

    void loadItems()
    
    const handleStorage = () => {
      void loadItems()
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('gallery-update', handleStorage)

    return () => {
      isMounted = false
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('gallery-update', handleStorage)
    }
  }, [category])

  const openModal = (item: GalleryItem, imageIndex: number = 0) => {
    setSelectedItem(item)
    setSelectedImageIndex(imageIndex)
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/70 shadow-sm">
          <Image
            src="/images/new-lemon-cursor.webp"
            alt=""
            width={48}
            height={48}
            className="opacity-50 object-contain"
          />
        </div>
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-border/50 bg-white/70 shadow-sm backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.02]"
            onClick={() => openModal(item)}
          >
            {/* Thumbnail */}
            <div className="aspect-[4/3] overflow-hidden bg-muted/30">
              {item.images[0] ? (
                <img
                  src={resolveGalleryImageUrl(item.images[0])}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-muted-foreground">이미지 없음</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <span className="mb-2 inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-foreground">
                {CATEGORY_LABELS[item.category]}
              </span>
              <h3 className="mb-1 font-semibold text-card-foreground line-clamp-1">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-3 whitespace-pre-wrap">
                {item.description}
              </p>
              
              {/* Image count indicator */}
              {item.images.length > 1 && (
                <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {item.images.length}장의 이미지
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedItem && (
        <ImageModal
          item={selectedItem}
          initialIndex={selectedImageIndex}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </>
  )
}
