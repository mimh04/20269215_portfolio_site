const fs = require('fs');
const path = require('path');

const standaloneServerPath = path.join(__dirname, 'dist', 'standalone', 'server.js');

process.env.PORT = process.env.PORT || '3000';
process.env.HOSTNAME = process.env.HOSTNAME || process.env.HOST || '0.0.0.0';
process.env.HOST = process.env.HOST || process.env.HOSTNAME;

if (process.env.RENDER_EXTERNAL_URL && !process.env.NEXT_PUBLIC_SITE_URL) {
  process.env.NEXT_PUBLIC_SITE_URL = process.env.RENDER_EXTERNAL_URL;
}

if (!fs.existsSync(standaloneServerPath)) {
  throw new Error(
    `Missing backend build output at ${standaloneServerPath}. Run the frontend build step first.`
  )
}

require(standaloneServerPath)
