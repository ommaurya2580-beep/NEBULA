// [Cadence Suggestion] Remove redundant JSDoc `@type` annotation to prevent type divergence
// Why: The variable `nextConfig` already has an explicit TypeScript type annotation (`: NextConfig`). The JSDoc `@type` comment is redundant and risks type divergence if the TypeScript type is updated but the JSDoc is not.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
