'use client'

import { useEffect, useState } from 'react'
import type { GalleryItem } from '@/lib/types'
import { buildArtImageToken, resolveGalleryImageUrl } from '@/lib/image-url'

type GalleryCategory = GalleryItem['category']

interface ArtsApiItem {
  relativePath: string
}

interface ArtCategoryCoverProps {
  category: GalleryCategory
  alt: string
  className?: string
}

export function ArtCategoryCover({ category, alt, className }: ArtCategoryCoverProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadCoverImage = async () => {
      try {
        const response = await fetch(`/api/arts?category=${category}&limit=1`, { cache: 'no-store' })

        if (!response.ok) {
          if (isMounted) {
            setImageUrl(null)
          }
          return
        }

        const data = (await response.json()) as { items?: ArtsApiItem[] }
        const firstItem = Array.isArray(data.items) ? data.items[0] : undefined

        if (!isMounted) {
          return
        }

        if (!firstItem?.relativePath) {
          setImageUrl(null)
          return
        }

        setImageUrl(resolveGalleryImageUrl(buildArtImageToken(firstItem.relativePath)))
      } catch {
        if (isMounted) {
          setImageUrl(null)
        }
      }
    }

    void loadCoverImage()

    return () => {
      isMounted = false
    }
  }, [category])

  if (!imageUrl) {
    return null
  }

  return <img src={imageUrl} alt={alt} loading="lazy" decoding="async" className={className} />
}
