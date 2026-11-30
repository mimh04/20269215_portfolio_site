import { cp, access } from 'node:fs/promises'
import { constants } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(scriptDir, '..')
const backendRoot = path.resolve(frontendRoot, '..', 'backend')
const sourceDist = path.join(frontendRoot, 'dist')
const sourceStatic = path.join(sourceDist, 'static')
const sourceBuildId = path.join(sourceDist, 'BUILD_ID')
const sourcePublic = path.join(frontendRoot, 'public')
const targetDist = path.join(backendRoot, 'dist')
const targetPublic = path.join(backendRoot, 'public')

async function ensureExists(targetPath, label) {
  try {
    await access(targetPath, constants.F_OK)
  } catch {
    throw new Error(`${label} not found: ${targetPath}`)
  }
}

async function main() {
  await ensureExists(sourceDist, 'Build output')
  await ensureExists(sourceBuildId, 'Production build ID')
  await ensureExists(sourceStatic, 'Static asset output')

  await cp(sourceDist, targetDist, { recursive: true })
  await cp(sourcePublic, targetPublic, { recursive: true })

  console.log(`Copied ${sourceDist} -> ${targetDist}`)
  console.log(`Copied ${sourcePublic} -> ${targetPublic}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})