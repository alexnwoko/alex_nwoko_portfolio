/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/trigger-to-action',
        destination: '/blog/from-trigger-to-coordinated-early-action',
        permanent: true,
      },
      /* Share pictures moved; keep previously shared links working */
      {
        source: '/blog/:slug/opengraph-image',
        destination: '/blog-images/og/:slug.jpg',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
