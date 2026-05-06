import { cp, rm, access } from 'node:fs/promises'
import { constants } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(scriptDir, '..')
const backendRoot = path.resolve(frontendRoot, '..', 'backend')
const sourceDist = path.join(frontendRoot, 'dist')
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

  await rm(targetDist, { recursive: true, force: true })
  await cp(sourceDist, targetDist, { recursive: true })

  await rm(targetPublic, { recursive: true, force: true })
  await cp(sourcePublic, targetPublic, { recursive: true })

  console.log(`Copied ${sourceDist} -> ${targetDist}`)
  console.log(`Copied ${sourcePublic} -> ${targetPublic}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})