/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.dospara.co.jp' },
    ],
  },
};
module.exports = nextConfig;
