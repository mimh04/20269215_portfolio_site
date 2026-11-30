import { cp, access } from 'node:fs/promises'
import { constants } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(scriptDir, '..')
const backendRoot = path.resolve(frontendRoot, '..', 'backend')
const sourceDist = path.join(frontendRoot, 'dist')
const sourceStatic = path.join(sourceDist, 'static')
const sourceStandaloneServer = path.join(sourceDist, 'standalone', 'server.js')
const sourcePublic = path.join(frontendRoot, 'public')
const targetDist = path.join(backendRoot, 'dist')
const targetPublic = path.join(backendRoot, 'public')
const targetStandaloneStatic = path.join(targetDist, 'standalone', 'dist', 'static')

async function ensureExists(targetPath, label) {
  try {
    await access(targetPath, constants.F_OK)
  } catch {
    throw new Error(`${label} not found: ${targetPath}`)
  }
}

async function main() {
  await ensureExists(sourceDist, 'Build output')
  await ensureExists(sourceStatic, 'Static asset output')
  await ensureExists(sourceStandaloneServer, 'Standalone server output')

  await cp(sourceDist, targetDist, { recursive: true })
  await cp(sourceStatic, targetStandaloneStatic, { recursive: true })

  await cp(sourcePublic, targetPublic, { recursive: true })

  console.log(`Copied ${sourceDist} -> ${targetDist}`)
  console.log(`Copied ${sourceStatic} -> ${targetStandaloneStatic}`)
  console.log(`Copied ${sourcePublic} -> ${targetPublic}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})