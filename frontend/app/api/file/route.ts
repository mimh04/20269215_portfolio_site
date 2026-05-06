import { type NextRequest, NextResponse } from 'next/server'
import { join } from 'path'
import { readFile } from 'fs/promises'
import { existsSync } from 'fs'

export async function GET(request: NextRequest) {
  try {
    const pathname = request.nextUrl.searchParams.get('pathname')

    if (!pathname) {
      return NextResponse.json({ error: 'Missing pathname' }, { status: 400 })
    }

    // Allow reading from the public directory.
    // IMPORTANT (Windows): `path.join(a, '/uploads/x')` discards `a`, so strip leading slashes first.
    const normalizedPath = pathname.replace(/^[\\/]+/, '')
    const safePath = normalizedPath.replace(/^(\.\.[\/\\])+/, '')
    const fullPath = join(process.cwd(), 'public', safePath)

    if (!existsSync(fullPath)) {
       // If it's a vercel URL or something else, handle gracefully or redirect
       if (pathname.startsWith('http')) {
         return NextResponse.redirect(pathname)
       }
       return new NextResponse('Not found', { status: 404 })
    }

    const data = await readFile(fullPath)
    const ext = fullPath.split('.').pop()?.toLowerCase()
    
    const mimeTypes: Record<string, string> = {
      'png': 'image/png',
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'webp': 'image/webp',
      'gif': 'image/gif'
    }

    return new NextResponse(data, {
      headers: {
        'Content-Type': mimeTypes[ext!] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('Error serving file:', error)
    return NextResponse.json({ error: 'Failed to serve file' }, { status: 500 })
  }
}
