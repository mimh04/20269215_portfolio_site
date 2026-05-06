import { promises as fs } from 'node:fs'
import path from 'node:path'
import { type NextRequest, NextResponse } from 'next/server'
import { getArtsRoot, isAllowedArtFile, normalizeArtRelativePath } from '@/lib/arts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const CONTENT_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
}

function resolveContentType(relativePath: string): string {
  const ext = path.extname(relativePath).toLowerCase()
  return CONTENT_TYPES[ext] ?? 'application/octet-stream'
}

export async function GET(request: NextRequest) {
  try {
    const rawPath = request.nextUrl.searchParams.get('path') ?? ''
    const relativePath = normalizeArtRelativePath(rawPath)

    if (!relativePath || !isAllowedArtFile(relativePath)) {
      return NextResponse.json({ error: 'Invalid path' }, { status: 400 })
    }

    const artsRoot = path.resolve(getArtsRoot())
    const absolutePath = path.resolve(path.join(artsRoot, relativePath))

    const isInsideRoot =
      absolutePath === artsRoot || absolutePath.startsWith(`${artsRoot}${path.sep}`)

    if (!isInsideRoot) {
      return NextResponse.json({ error: 'Invalid path' }, { status: 400 })
    }

    const [fileData, stat] = await Promise.all([fs.readFile(absolutePath), fs.stat(absolutePath)])

    return new NextResponse(fileData, {
      headers: {
        'Content-Type': resolveContentType(relativePath),
        'Cache-Control': 'public, max-age=300',
        'Last-Modified': stat.mtime.toUTCString(),
      },
    })
  } catch (error) {
    const nodeError = error as NodeJS.ErrnoException

    if (nodeError.code === 'ENOENT') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    console.error('Failed to serve arts file:', error)
    return NextResponse.json({ error: 'Failed to serve arts file' }, { status: 500 })
  }
}
