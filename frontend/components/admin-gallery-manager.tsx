'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2, Upload, X, Loader2, Edit2 } from 'lucide-react'
import { toast } from 'sonner'
import { getGalleryItems, saveGalleryItem, deleteGalleryItem, generateId } from '@/lib/storage'
import type { GalleryItem } from '@/lib/types'

const categories = [
  { value: 'webtoon', label: '웹툰' },
  { value: 'story', label: '오리지널 기획안' },
  { value: 'storyboard', label: '콘티' },
  { value: 'ld', label: 'LD 일러스트' },
  { value: 'sd', label: 'SD 일러스트' },
] as const

export function AdminGalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [isAdding, setIsAdding] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'webtoon' as GalleryItem['category'],
    images: [] as string[],
    layoutCards: [
      { title: '', description: '', link: '' },
      { title: '', description: '', link: '' },
      { title: '', description: '', link: '' },
    ] as Array<{ title: string; description: string; link?: string }>,
  })
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadItems()
  }, [])

  const loadItems = () => {
    const allItems = getGalleryItems()
    setItems(allItems.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const uploadedPaths: string[] = []

    try {
      for (const file of Array.from(files)) {
        const formDataUpload = new FormData()
        formDataUpload.append('file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formDataUpload,
        })

        if (!response.ok) throw new Error('Upload failed')

        const { pathname } = await response.json()
        uploadedPaths.push(pathname)
      }

      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedPaths],
      }))
      toast.success(`${uploadedPaths.length} image(s) uploaded`)
    } catch {
      toast.error('Failed to upload images')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a title')
      return
    }
    if (formData.images.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    const now = new Date().toISOString()
    const item: GalleryItem = {
      id: editingItem?.id || generateId(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      images: formData.images,
      layout:
        formData.category === 'webtoon' || formData.category === 'story'
          ? {
              variant: 'webtoon-story',
              cards: formData.layoutCards.map((card) => ({
                title: card.title,
                description: card.description,
                link: card.link,
              })),
            }
          : undefined,
      createdAt: editingItem?.createdAt || now,
      updatedAt: now,
    }

    saveGalleryItem(item)
    window.dispatchEvent(new Event('gallery-update'))
    toast.success(editingItem ? 'Item updated!' : 'Item added!')
    resetForm()
    loadItems()
  }

  const handleEdit = (item: GalleryItem) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      description: item.description,
      category: item.category,
      images: item.images,
      layoutCards:
        item.layout?.variant === 'webtoon-story'
          ? [
              item.layout.cards[0] ?? { title: '', description: '', link: '' },
              item.layout.cards[1] ?? { title: '', description: '', link: '' },
              item.layout.cards[2] ?? { title: '', description: '', link: '' },
            ]
          : [
              { title: '', description: '', link: '' },
              { title: '', description: '', link: '' },
              { title: '', description: '', link: '' },
            ],
    })
    setIsAdding(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      deleteGalleryItem(id)
      window.dispatchEvent(new Event('gallery-update'))
      toast.success('Item deleted')
      loadItems()
    }
  }

  const resetForm = () => {
    setIsAdding(false)
    setEditingItem(null)
    setFormData({
      title: '',
      description: '',
      category: 'webtoon',
      images: [],
      layoutCards: [
        { title: '', description: '', link: '' },
        { title: '', description: '', link: '' },
        { title: '', description: '', link: '' },
      ],
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-card-foreground">Gallery Management</h2>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        )}
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <div className="rounded-xl border border-border bg-muted/30 p-6">
          <h3 className="mb-4 font-medium text-card-foreground">
            {editingItem ? 'Edit Item' : 'Add New Item'}
          </h3>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Enter title"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      category: e.target.value as GalleryItem['category'],
                    }))
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                placeholder="Enter description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Images</Label>
              <div className="rounded-lg border border-dashed border-input p-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="gallery-upload"
                />
                <label
                  htmlFor="gallery-upload"
                  className="flex cursor-pointer flex-col items-center gap-2"
                >
                  {uploading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  ) : (
                    <Upload className="h-8 w-8 text-muted-foreground" />
                  )}
                  <span className="text-sm text-muted-foreground">
                    {uploading ? 'Uploading...' : 'Click to upload images'}
                  </span>
                  {(formData.category === 'webtoon' || formData.category === 'story') && (
                    <span className="text-xs text-muted-foreground">
                      웹툰/오리지널 기획안 레이아웃은 이미지 4장(메인 1 + 카드 3) 업로드를 권장합니다.
                    </span>
                  )}
                </label>
              </div>

              {(formData.category === 'webtoon' || formData.category === 'story') && (
                <div className="mt-4 space-y-3 rounded-lg border border-border bg-card/60 p-4">
                  <div className="text-sm font-medium text-card-foreground">
                    웹툰/오리지널 기획안 레이아웃(우측 카드 텍스트)
                  </div>
                  {formData.layoutCards.map((card, idx) => (
                    <div key={idx} className="grid gap-3 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label>카드 {idx + 1} 제목</Label>
                        <Input
                          value={card.title}
                          onChange={(e) =>
                            setFormData((p) => {
                              const next = [...p.layoutCards]
                              next[idx] = { ...next[idx], title: e.target.value }
                              return { ...p, layoutCards: next }
                            })
                          }
                          placeholder="예) 01."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>카드 {idx + 1} 설명</Label>
                        <Textarea
                          value={card.description}
                          onChange={(e) =>
                            setFormData((p) => {
                              const next = [...p.layoutCards]
                              next[idx] = { ...next[idx], description: e.target.value }
                              return { ...p, layoutCards: next }
                            })
                          }
                          placeholder="짧은 설명 (엔터로 줄바꿈 가능)"
                          rows={2}
                          className="min-h-[60px]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>카드 {idx + 1} 링크</Label>
                        <Input
                          value={card.link || ''}
                          onChange={(e) =>
                            setFormData((p) => {
                              const next = [...p.layoutCards]
                              next[idx] = { ...next[idx], link: e.target.value }
                              return { ...p, layoutCards: next }
                            })
                          }
                          placeholder="이동할 URL"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {formData.images.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.images.map((path, index) => (
                    <div key={index} className="relative">
                      <img
                        src={`/api/file?pathname=${encodeURIComponent(path)}`}
                        alt={`Image ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-20 w-20 rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave}>
                {editingItem ? 'Update' : 'Add Item'}
              </Button>
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Items List */}
      <div className="space-y-4">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No gallery items yet. Add your first item!
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                {item.images[0] ? (
                  <img
                    src={`/api/file?pathname=${encodeURIComponent(item.images[0])}`}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    No img
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-card-foreground truncate">{item.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2 whitespace-pre-wrap break-words">
                  {item.description}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    {categories.find((c) => c.value === item.category)?.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.images.length} image(s)
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
