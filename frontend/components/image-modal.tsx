'use client'

import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { GalleryItem } from '@/lib/types'
import { resolveGalleryImageUrl } from '@/lib/image-url'

interface ImageModalProps {
  item: GalleryItem
  initialIndex?: number
  onClose: () => void
}

export function ImageModal({ item, initialIndex = 0, onClose }: ImageModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  const useWebtoonStoryLayout =
    item.layout?.variant === 'webtoon-story' && item.images.length >= 2

  const layoutCards =
    item.layout?.variant === 'webtoon-story' ? item.layout.cards : []

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % item.images.length)
  }, [item.images.length])

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length)
  }, [item.images.length])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (!useWebtoonStoryLayout) {
        if (e.key === 'ArrowRight') goNext()
        if (e.key === 'ArrowLeft') goPrev()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose, goNext, goPrev])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-4 z-10 h-10 w-10 rounded-full bg-card/80 hover:bg-card"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
        <span className="sr-only">Close</span>
      </Button>

      {/* Main content */}
      <div
        className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        {useWebtoonStoryLayout ? (
          <div className="w-full max-w-6xl rounded-2xl bg-card/80 p-6 shadow-sm backdrop-blur-sm">
            <div className="mb-4 flex flex-col items-end gap-2 text-right">
              <h2 className="text-2xl font-bold text-card-foreground">{item.title}</h2>
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground whitespace-pre-wrap">{item.description}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
              {/* Left main image */}
              <div 
                className="overflow-hidden rounded-2xl bg-muted/30 ml-auto cursor-pointer transition-transform hover:scale-[1.02]"
                onClick={() => window.open(resolveGalleryImageUrl(item.images[0]), '_blank')}
              >
                <img
                  src={resolveGalleryImageUrl(item.images[0])}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right cards (up to 3) */}
              <div className="space-y-4">
                {[0, 1, 2].map((cardIndex) => {
                  const image = item.images[cardIndex + 1]
                  const card = layoutCards[cardIndex]

                  return (
                    <div
                      key={cardIndex}
                      className="flex items-center justify-between gap-6 rounded-xl border border-border bg-background/80 p-5 shadow-sm"
                    >
                      <div className="min-w-0 pr-4 text-right ml-auto">
                        <div className="text-base font-bold text-card-foreground">
                          {card?.title?.trim() ? card.title : `${String(cardIndex + 1).padStart(2, '0')}.`}
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground whitespace-pre-wrap">
                          {card?.description?.trim()
                            ? card.description
                            : '관리자 페이지에서 카드 설명을 입력할 수 있어요.'}
                        </div>
                      </div>
                      <div className="h-40 w-40 sm:h-56 sm:w-56 flex-shrink-0 overflow-hidden rounded-lg bg-muted/30 border border-border cursor-pointer transition-transform hover:scale-105">
                        {image ? (
                          card?.link ? (
                            <a href={card.link} target="_blank" rel="noopener noreferrer" className="block h-full w-full">
                              <img
                                src={resolveGalleryImageUrl(image)}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            </a>
                          ) : (
                            <img
                              src={resolveGalleryImageUrl(image)}
                              alt=""
                              onClick={() => {
                                // If no link, open image in new tab or just a simple window.open
                                window.open(resolveGalleryImageUrl(image), '_blank')
                              }}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          )
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                            No img
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Image */}
            <div 
              className="relative flex flex-1 items-center justify-center overflow-hidden cursor-pointer"
              onClick={() => window.open(resolveGalleryImageUrl(item.images[currentIndex]), '_blank')}
              title="클릭하여 원본 크기로 보기"
            >
              <img
                src={resolveGalleryImageUrl(item.images[currentIndex])}
                alt={`${item.title} - Image ${currentIndex + 1}`}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full rounded-lg object-contain transition-transform hover:scale-[1.01]"
              />

              {/* Navigation arrows */}
              {item.images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 h-12 w-12 rounded-full bg-card/80 hover:bg-card"
                    onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  >
                    <ChevronLeft className="h-6 w-6" />
                    <span className="sr-only">Previous image</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 h-12 w-12 rounded-full bg-card/80 hover:bg-card"
                    onClick={(e) => { e.stopPropagation(); goNext(); }}
                  >
                    <ChevronRight className="h-6 w-6" />
                    <span className="sr-only">Next image</span>
                  </Button>
                </>
              )}
            </div>

            {/* Info panel */}
            <div className="mt-4 w-full max-w-2xl rounded-xl bg-card p-6 text-center">
              <h2 className="mb-2 text-xl font-bold text-card-foreground">{item.title}</h2>
              <p className="text-muted-foreground whitespace-pre-wrap">{item.description}</p>

              {/* Thumbnail navigation */}
              {item.images.length > 1 && (
                <div className="mt-4 flex justify-center gap-2 overflow-x-auto">
                  {item.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        index === currentIndex
                          ? 'border-primary'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={resolveGalleryImageUrl(image)}
                        alt={`Thumbnail ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Image counter */}
              {item.images.length > 1 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  {currentIndex + 1} / {item.images.length}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
