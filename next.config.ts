// [Cadence Suggestion] Missing critical production security headers and redundant JSDoc type annotation.
// Why: The configuration is devoid of essential security headers such as Content Security Policy (CSP) and X-Frame-Options, which are critical for production security. Additionally, the `@type` JSDoc comment is redundant in a TypeScript file where the type is explicitly inferred and enforced by the `NextConfig` interface, creating unnecessary technical debt.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
