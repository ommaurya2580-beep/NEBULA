// [Cadence Suggestion] Remove redundant JSDoc type annotation to prevent type divergence.
// Why: The file already imports and applies explicit TypeScript typing via `const nextConfig: NextConfig`, making the JSDoc `@type` annotation redundant and a potential source of drift between JSDoc and actual TypeScript types.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
