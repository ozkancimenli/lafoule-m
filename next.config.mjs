import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const redirectList = JSON.parse(
  readFileSync(new URL('./redirects.json', import.meta.url), 'utf8')
);
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';

/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  productionBrowserSourceMaps: false,
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@supabase/supabase-js', 'date-fns'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year for better caching
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
    ],
  },
  async redirects() {
    // Silinen otomatik kopya yazılar asıl yazıya kalıcı yönlenir (2026-11-07).
    return redirectList;
  },
  async headers() {
    // Immutable, reviewed workshop snapshot. Its single inline script includes the WASM bytes.
    const html = readFileSync(
      new URL('./public/ventura/mezetsi-v6.html', import.meta.url),
      'utf8'
    );
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    if (scripts.length !== 1)
      throw new Error('Expected one embedded workshop script');
    const scriptHash = createHash('sha256')
      .update(scripts[0][1])
      .digest('base64');
    return [
      {
        source: '/ventura/mezetsi-v6.html',
        headers: [
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'none'; script-src 'sha256-" +
              scriptHash +
              "' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; connect-src 'none'; img-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; sandbox allow-scripts",
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), geolocation=(), microphone=()',
          },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
    ];
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true, // Enable ETags for better caching
  httpAgentOptions: {
    keepAlive: true,
  },
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  reactStrictMode: true,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  skipMiddlewareUrlNormalize: true,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Output standalone for better Vercel deployment
  output: 'standalone',
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'append' }],
      [rehypePrettyCode, { theme: 'github-dark' }],
    ],
  },
});

export default withMDX(nextConfig);
