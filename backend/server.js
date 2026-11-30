const path = require('path');
const { spawn } = require('node:child_process');

const frontendRoot = path.resolve(__dirname, '..', 'frontend');
const nextCliPath = require.resolve('next/dist/bin/next', { paths: [frontendRoot] });

process.env.PORT = process.env.PORT || '3000';

if (process.env.RENDER_EXTERNAL_URL && !process.env.NEXT_PUBLIC_SITE_URL) {
  process.env.NEXT_PUBLIC_SITE_URL = process.env.RENDER_EXTERNAL_URL;
}

const server = spawn(
  process.execPath,
  [nextCliPath, 'start', '--hostname', process.env.HOST || '0.0.0.0'],
  {
    cwd: frontendRoot,
    env: process.env,
    stdio: 'inherit',
  }
);
let shutdownRequested = false;

server.on('error', (error) => {
  console.error('Failed to start Next.js server:', error);
  process.exitCode = 1;
});

server.on('exit', (code, signal) => {
  process.exitCode = code ?? (shutdownRequested && signal ? 0 : 1);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    shutdownRequested = true;
    server.kill(signal);
  });
}
