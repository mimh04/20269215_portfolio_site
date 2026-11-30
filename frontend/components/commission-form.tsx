'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Upload, X, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { saveInquiry, generateId } from '@/lib/storage'
import type { CommissionInquiry } from '@/lib/types'

const formSchema = z.object({
  name: z.string().min(1, '이름을 입력해 주세요'),
  email: z.string().email('올바른 이메일 주소를 입력해 주세요'),
  projectType: z.string().min(1, '프로젝트 유형을 선택해 주세요'),
  budget: z.string().min(1, '예산 범위를 선택해 주세요'),
  deadline: z.string().min(1, '희망 마감일을 입력해 주세요'),
  description: z.string().min(10, '프로젝트 설명을 10자 이상 입력해 주세요'),
})

type FormData = z.infer<typeof formSchema>

const projectTypes = [
  '캐릭터 일러스트',
  '웹툰 패널',
  '풀 일러스트',
  '캐릭터 디자인',
  '스토리 일러스트',
  '기타',
]

const budgetRanges = [
  '5만원 미만',
  '5만원 - 10만원',
  '10만원 - 20만원',
  '20만원 - 50만원',
  '50만원 이상',
  '협의 가능',
]

export function CommissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [referenceImages, setReferenceImages] = useState<string[]>([])
  const [uploadingImages, setUploadingImages] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploadingImages(true)
    const uploadedPaths: string[] = []

    try {
      for (const file of Array.from(files)) {
        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          throw new Error('Upload failed')
        }

        const { pathname } = await response.json()
        uploadedPaths.push(pathname)
      }

      setReferenceImages((prev) => [...prev, ...uploadedPaths])
      toast.success(`${uploadedPaths.length}개의 이미지가 업로드되었습니다`)
    } catch {
      toast.error('이미지 업로드에 실패했습니다')
    } finally {
      setUploadingImages(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const removeImage = (index: number) => {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)

    try {
      const inquiry: CommissionInquiry = {
        id: generateId(),
        ...data,
        referenceImages,
        status: 'pending',
        createdAt: new Date().toISOString(),
        chatMessages: [],
      }

      saveInquiry(inquiry)
      window.dispatchEvent(new Event('inquiry-update'))

      toast.success('커미션/작업 문의가 성공적으로 제출되었습니다!')
      reset()
      setReferenceImages([])
    } catch {
      toast.error('문의 제출에 실패했습니다')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name & Email */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">이름</Label>
          <Input
            id="name"
            placeholder="이름을 입력해 주세요"
            {...register('name')}
            className={`rounded-xl ${errors.name ? 'border-destructive' : ''}`}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            {...register('email')}
            className={`rounded-xl ${errors.email ? 'border-destructive' : ''}`}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Project Type */}
      <div className="space-y-2">
        <Label htmlFor="projectType">프로젝트 유형</Label>
        <select
          id="projectType"
          {...register('projectType')}
          className={`flex h-10 w-full rounded-xl border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            errors.projectType ? 'border-destructive' : 'border-input'
          }`}
        >
          <option value="">프로젝트 유형을 선택해 주세요</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.projectType && (
          <p className="text-sm text-destructive">{errors.projectType.message}</p>
        )}
      </div>

      {/* Budget & Deadline */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="budget">예산 범위</Label>
          <select
            id="budget"
            {...register('budget')}
            className={`flex h-10 w-full rounded-xl border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              errors.budget ? 'border-destructive' : 'border-input'
            }`}
          >
            <option value="">예산 범위를 선택해 주세요</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="text-sm text-destructive">{errors.budget.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="deadline">희망 마감일</Label>
          <Input
            id="deadline"
            type="date"
            {...register('deadline')}
            className={`rounded-xl ${errors.deadline ? 'border-destructive' : ''}`}
          />
          {errors.deadline && (
            <p className="text-sm text-destructive">{errors.deadline.message}</p>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">프로젝트 설명</Label>
        <Textarea
          id="description"
          placeholder="프로젝트에 대해 자세히 설명해 주세요..."
          rows={5}
          {...register('description')}
          className={`rounded-xl ${errors.description ? 'border-destructive' : ''}`}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* Reference Images */}
      <div className="space-y-2">
        <Label>참고 이미지 (선택사항)</Label>
        <div className="rounded-2xl border border-dashed border-input bg-white/50 p-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
            id="reference-upload"
          />
          <label
            htmlFor="reference-upload"
            className="flex cursor-pointer flex-col items-center gap-2 text-center"
          >
            {uploadingImages ? (
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            ) : (
              <Upload className="h-8 w-8 text-muted-foreground" />
            )}
            <span className="text-sm text-muted-foreground">
              {uploadingImages ? '업로드 중...' : '클릭하여 참고 이미지 업로드'}
            </span>
          </label>
        </div>

        {/* Uploaded images preview */}
        {referenceImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {referenceImages.map((path, index) => (
              <div key={index} className="relative">
                <img
                  src={`/api/file?pathname=${encodeURIComponent(path)}`}
                  alt={`참고 이미지 ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 rounded-xl object-cover"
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

      {/* Submit Button */}
      <Button type="submit" className="w-full rounded-xl" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            제출 중...
          </>
        ) : (
          '문의 제출하기'
        )}
      </Button>
    </form>
  )
}
