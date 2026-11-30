import 'server-only'

import { promises as fs, type Dirent } from 'node:fs'
import path from 'node:path'
import type { GalleryItem } from './types'

export type GalleryCategory = GalleryItem['category']

export interface ArtAsset {
  id: string
  relativePath: string
  title: string
  category: GalleryCategory | null
  updatedAt: string
}

const GALLERY_CATEGORIES: readonly GalleryCategory[] = ['webtoon', 'story', 'storyboard', 'ld', 'sd']
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'])

export function isGalleryCategory(value: string): value is GalleryCategory {
  return GALLERY_CATEGORIES.includes(value as GalleryCategory)
}

export function getArtsRoot(): string {
  return path.join(process.cwd(), 'src', 'arts')
}

export function normalizeArtRelativePath(input: string): string | null {
  if (!input) {
    return null
  }

  const normalized = path.posix.normalize(input.replace(/\\/g, '/').trim())

  if (!normalized || normalized === '.' || normalized.startsWith('/') || normalized === '..') {
    return null
  }

  if (normalized.startsWith('../') || normalized.includes('/../')) {
    return null
  }

  return normalized
}

export function isAllowedArtFile(relativePath: string): boolean {
  const ext = path.extname(relativePath).toLowerCase()
  return ALLOWED_EXTENSIONS.has(ext)
}

function toDisplayTitle(relativePath: string): string {
  const baseName = path.basename(relativePath, path.extname(relativePath))
  return baseName.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function inferCategory(relativePath: string): GalleryCategory | null {
  const normalized = relativePath.toLowerCase().replace(/\\/g, '/')
  const [firstSegment = ''] = normalized.split('/')

  if (isGalleryCategory(firstSegment)) {
    return firstSegment
  }

  const filename = path.basename(normalized, path.extname(normalized))

  for (const category of GALLERY_CATEGORIES) {
    if (
      filename.startsWith(`${category}-`) ||
      filename.startsWith(`${category}_`) ||
      filename.includes(`[${category}]`)
    ) {
      return category
    }
  }

  return null
}

async function walkArtFiles(absoluteDir: string, relativeDir = ''): Promise<string[]> {
  let entries: Dirent[]

  try {
    entries = await fs.readdir(absoluteDir, { withFileTypes: true })
  } catch (error) {
    const nodeError = error as NodeJS.ErrnoException
    if (nodeError.code === 'ENOENT') {
      return []
    }
    throw error
  }

  const files: string[] = []

  for (const entry of entries) {
    const relativePath = relativeDir ? `${relativeDir}/${entry.name}` : entry.name
    const absolutePath = path.join(absoluteDir, entry.name)

    if (entry.isDirectory()) {
      const nestedFiles = await walkArtFiles(absolutePath, relativePath)
      files.push(...nestedFiles)
      continue
    }

    if (!entry.isFile() || !isAllowedArtFile(relativePath)) {
      continue
    }

    files.push(relativePath)
  }

  return files
}

export async function listArtAssets(category?: GalleryCategory): Promise<ArtAsset[]> {
  const artsRoot = getArtsRoot()
  const relativeFiles = await walkArtFiles(artsRoot)

  const assets = await Promise.all(
    relativeFiles.map(async (relativePath) => {
      const absolutePath = path.join(artsRoot, relativePath)

      try {
        const stat = await fs.stat(absolutePath)
        const inferredCategory = inferCategory(relativePath)

        return {
          id: `arts-${relativePath}`,
          relativePath,
          title: toDisplayTitle(relativePath),
          category: inferredCategory,
          updatedAt: stat.mtime.toISOString(),
        } satisfies ArtAsset
      } catch {
        return null
      }
    })
  )

  return assets
    .filter((asset): asset is ArtAsset => {
      if (!asset) {
        return false
      }
      if (!category) {
        return true
      }
      return asset.category === category
    })
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
}
