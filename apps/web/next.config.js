/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@neet/ui', '@neet/database', '@neet/auth'],
}

module.exports = nextConfig
