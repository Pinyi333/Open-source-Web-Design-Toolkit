import type { NextConfig } from "next";

/**
 * Baseline security headers for every route.
 *
 * Deliberately narrow: no script-src/style-src/connect-src/frame-src, because
 * the theme script is inline, the Site Planner calls api.anthropic.com from the
 * browser, and the Responsive Tester frames arbitrary sites. Those would need a
 * nonce-based CSP to lock down without breaking the tools.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
