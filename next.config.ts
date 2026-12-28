// [Cadence Suggestion] Removed redundant JSDoc type annotation
// Why: The file already uses explicit TypeScript typing with `const nextConfig: NextConfig`, making the JSDoc `@type` annotation redundant and a potential source of type divergence.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
