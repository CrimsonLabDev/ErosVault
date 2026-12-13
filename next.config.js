const path = require('path')

// Webpack walks above the repo when a parent lockfile exists.
// The extra root is ignored so the watcher stays on this project.
// A Windows drive root is not usable here: `C:\` is an invalid watchpack
// regex (the backslash escapes the parenthesis) and would hide the disk.
function outsideWatchRoot() {
  const outside = path.resolve(__dirname, '..', '..').replace(/\\/g, '/')
  if (/^[A-Za-z]:\/$/.test(outside)) return null
  return outside
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'out',
  trailingSlash: true,
  images: { unoptimized: true },
  webpack: (config, { dev }) => {
    if (dev) {
      const ignored = [
        '**/node_modules/**',
        '**/.git/**',
        '**/.next/**',
        '**/out/**',
        '**/dist-electron/**',
      ]
      const outside = outsideWatchRoot()
      if (outside) ignored.push(outside)
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored,
      }
    }
    return config
  },
}

module.exports = nextConfig