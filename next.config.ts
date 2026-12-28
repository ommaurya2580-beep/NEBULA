// [Cadence Suggestion] Removed redundant JSDoc type annotation
// Why: The explicit TypeScript type annotation `: NextConfig` already defines the type. The JSDoc `@type` block is redundant and creates a risk of type divergence if one annotation is updated without the other.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
