import { type NextRequest, NextResponse } from 'next/server'
import { isGalleryCategory, listArtAssets, type GalleryCategory } from '@/lib/arts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const rawCategory = request.nextUrl.searchParams.get('category')?.toLowerCase() ?? null
    let category: GalleryCategory | undefined

    if (rawCategory !== null) {
      if (!isGalleryCategory(rawCategory)) {
        return NextResponse.json({ error: 'Invalid category' }, { status: 400 })
      }
      category = rawCategory
    }

    const rawLimit = request.nextUrl.searchParams.get('limit')
    let limit: number | undefined

    if (rawLimit) {
      const parsed = Number.parseInt(rawLimit, 10)
      if (Number.isFinite(parsed) && parsed > 0) {
        limit = Math.min(parsed, 100)
      }
    }

    const assets = await listArtAssets(category)
    const items = typeof limit === 'number' ? assets.slice(0, limit) : assets

    return NextResponse.json(
      { items },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  } catch (error) {
    console.error('Failed to list arts:', error)
    return NextResponse.json({ error: 'Failed to load arts' }, { status: 500 })
  }
}
