const { existsSync } = require('node:fs')
const { spawnSync } = require('node:child_process')
const path = require('node:path')

const backendStandaloneServer = path.join(__dirname, '..', 'backend', 'dist', 'standalone', 'server.js')

if (!existsSync(backendStandaloneServer)) {
  const isWindows = process.platform === 'win32'
  const command = isWindows ? 'cmd.exe' : 'npm'
  const args = isWindows ? ['/d', '/s', '/c', 'npm run build'] : ['run', 'build']

  const result = spawnSync(command, args, {
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit',
    env: process.env,
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}