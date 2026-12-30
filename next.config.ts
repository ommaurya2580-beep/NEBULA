// [Cadence Suggestion] Redundant JSDoc type declaration in TypeScript file
// Why: The file is a TypeScript module (.ts) where the variable `nextConfig` is explicitly typed as `NextConfig`. The JSDoc annotation `@type {import('next').NextConfig}` is redundant, violates linter rules for TypeScript files, and creates a risk of type divergence if the JSDoc is updated without the explicit type annotation, or vice versa.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
