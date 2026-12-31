// [Cadence Suggestion] Remove redundant JSDoc annotation for TypeScript variable
// Why: The variable `nextConfig` already has an explicit TypeScript type annotation (`: NextConfig`). The accompanying JSDoc comment `@type {import('next').NextConfig}` is redundant, creates maintenance overhead, and risks type divergence if one annotation is updated and the other is not. TypeScript files do not require JSDoc type annotations for variables that have explicit type annotations.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
