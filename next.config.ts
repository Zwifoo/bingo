import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* PWA Configuration */
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  /* Optimize for PWA - Remove problematic experimental features */
  // experimental: {
  //   optimizeCss: true, // Requires critters package
  // },
  
  /* Compression */
  compress: true,
  
  /* Image optimization */
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 31536000,
  },
  
  /* Output configuration for static export if needed */
  // output: 'export',
  // trailingSlash: true,
  
  /* PWA specific redirects */
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
