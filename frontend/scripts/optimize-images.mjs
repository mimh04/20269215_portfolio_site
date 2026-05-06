import { promises as fs } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const PROJECT_ROOT = process.cwd()
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public')
const MAX_WIDTH = 1200
const MAX_BYTES = 300 * 1024

const RASTER_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.svg'])

async function walk(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true })
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dirPath, entry.name)
      if (entry.isDirectory()) {
        return walk(fullPath)
      }
      return fullPath
    })
  )

  return files.flat()
}

function shouldProcess(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  if (!RASTER_EXTENSIONS.has(ext)) return false
  return true
}

async function buildOptimizedBuffer(inputBuffer, initialWidth) {
  let width = initialWidth
  let quality = 82
  const minQuality = 38
  let best = null

  for (let attempt = 0; attempt < 25; attempt += 1) {
    const current = await sharp(inputBuffer, { animated: false, failOn: 'none' })
      .rotate()
      .resize({
        width: Math.max(320, Math.round(width)),
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 6 })
      .toBuffer({ resolveWithObject: true })

    if (!best || current.data.length < best.data.length) {
      best = current
    }

    if (current.data.length <= MAX_BYTES) {
      return current
    }

    if (quality > 56) {
      quality -= 6
      continue
    }

    if (quality > minQuality) {
      quality -= 4
      continue
    }

    if (width > 640) {
      width = Math.floor(width * 0.9)
      quality = 78
      continue
    }

    break
  }

  return best
}

async function optimizeImage(filePath) {
  const inputBuffer = await fs.readFile(filePath)
  const metadata = await sharp(inputBuffer, { failOn: 'none' }).metadata()
  const sourceWidth = metadata.width ?? MAX_WIDTH
  const targetWidth = Math.min(sourceWidth, MAX_WIDTH)
  const optimized = await buildOptimizedBuffer(inputBuffer, targetWidth)

  if (!optimized) {
    throw new Error('Failed to generate optimized buffer.')
  }

  const outputPath = filePath.replace(/\.[^.]+$/, '.webp')
  await fs.writeFile(outputPath, optimized.data)

  if (path.resolve(outputPath) !== path.resolve(filePath)) {
    await fs.unlink(filePath)
  }

  return {
    sourcePath: filePath,
    outputPath,
    sourceBytes: inputBuffer.length,
    outputBytes: optimized.data.length,
    outputWidth: optimized.info.width,
  }
}

async function main() {
  const allFiles = await walk(PUBLIC_DIR)
  const targets = allFiles.filter(shouldProcess)

  if (targets.length === 0) {
    return
  }

  const results = []
  const failures = []

  for (const filePath of targets) {
    try {
      const result = await optimizeImage(filePath)
      results.push(result)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      failures.push({ filePath, message })
    }
  }

  const overWidth = results.filter((item) => (item.outputWidth ?? 0) > MAX_WIDTH)

  if (failures.length > 0 || overWidth.length > 0) {
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})