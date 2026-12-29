// [Cadence Suggestion] Removed redundant JSDoc type annotation to prevent type divergence.
// Why: The variable `nextConfig` is already explicitly typed with `: NextConfig`. Adding a JSDoc `@type` comment for the same type is redundant and creates a risk that the two type definitions will diverge over time, confusing developers and IDEs.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
