import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  // AGENTS.md est tenu à la main : next dev ne doit pas le réécrire.
  agentRules: false,
  outputFileTracingIncludes: {
    "*": ["./app/generated/prisma/**/*"],
  },
  experimental: {
    agentUpgrade: false,
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  async redirects() {
    return [
      { source: "/", destination: "/fr", permanent: true },
      { source: "/images/products/beige.webp", destination: "/images/products/chechia-bandeau-beige-noir.webp", statusCode: 301 },
      { source: "/images/products/olive.webp", destination: "/images/products/chechia-bandeau-olive-anthracite.webp", statusCode: 301 },
      { source: "/images/products/black.webp", destination: "/images/products/chechia-bandeau-noir-uni.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-beige.webp", destination: "/images/products/chechia-bandeau-beige-noir.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-marine.webp", destination: "/images/products/chechia-bandeau-bleu-marine.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-noir.webp", destination: "/images/products/chechia-bandeau-noir-uni.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-olive.webp", destination: "/images/products/chechia-bandeau-olive-noir.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-taupe.webp", destination: "/images/products/chechia-bandeau-beige-noir.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-marron.webp", destination: "/images/products/chechia-bandeau-bordeaux.webp", statusCode: 301 },
      { source: "/images/products/chechia-crochet-blanc.webp", destination: "/images/products/chechia-bandeau-blanc.webp", statusCode: 301 },
      { source: "/images/brand/wordmark.webp", destination: "/images/brand/logo-al-mumayyiz.webp", statusCode: 301 },
      { source: "/images/brand/wordmark-cream.webp", destination: "/images/brand/logo-ivoire.webp", statusCode: 301 },
      { source: "/images/brand/wordmark-gold.png", destination: "/images/brand/logo-ivoire.webp", statusCode: 301 },
      { source: "/images/factory/atelier-chechias.webp", destination: "/images/factory/atelier-al-mumayyiz.webp", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
