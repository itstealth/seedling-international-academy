import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. Without it, Turbopack picks up the
  // stray pnpm-lock.yaml in the parent folder and watches every sibling project.
  turbopack: { root: path.join(__dirname) },
  // Isolate generated route types when building a release beside the active build.
  typescript: { tsconfigPath: process.env.NEXT_TSCONFIG_PATH || "tsconfig.json" },
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  compress: true,
  poweredByHeader: false,
  experimental: {
    cpus: 1,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cambridge.seedlingschools.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'seedlingschools.com',
      },
      {
        protocol: 'https',
        hostname: 'pplx-res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      { source: "/sia", destination: "/campuses/sia", statusCode: 301 },
      { source: "/smia", destination: "/campuses/smia", statusCode: 301 },
      { source: "/mandatory-disclosure", destination: "/mandatory-disclosures", statusCode: 301 },
      { source: "/academics/learning-support", destination: "/learning-support", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/video/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:file(.+\\.(?:ico|png|jpg|jpeg|webp|avif|svg|woff2|woff|ttf))',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
