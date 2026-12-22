// [Cadence Suggestion] Add critical production security headers (CSP, X-Frame-Options) and remove redundant JSDoc annotation.
// Why: The current configuration lacks essential security headers for production environments, exposing the application to potential XSS and clickjacking attacks. The `@type` JSDoc comment is redundant because this is a TypeScript file where types are statically inferred and enforced by the `NextConfig` interface.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
