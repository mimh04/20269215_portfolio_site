const { spawnSync } = require('node:child_process')
const path = require('node:path')

const frontendRoot = path.join(__dirname, '..', 'frontend')

const isWindows = process.platform === 'win32'
const command = isWindows ? 'cmd.exe' : 'npm'
const args = isWindows ? ['/d', '/s', '/c', 'npm run build:deploy'] : ['run', 'build:deploy']

const result = spawnSync(command, args, {
  cwd: frontendRoot,
  stdio: 'inherit',
  env: process.env,
})

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}