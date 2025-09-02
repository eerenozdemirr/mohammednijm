/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  serverExternalPackages: ['mongoose'],
  images: {
    domains: ['localhost'],
    unoptimized: true
  }
}

module.exports = nextConfig
