/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {},   // ✅ must be object
  },
  serverExternalPackages: ['mongoose'], // ✅ moved here
  images: {
    domains: ['m.media-amazon.com'],
  },
};

module.exports = nextConfig;
