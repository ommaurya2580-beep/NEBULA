// [Cadence Suggestion] Remove redundant JSDoc `@type` annotation to prevent type divergence
// Why: The file is a TypeScript module (`next.config.ts`) and the variable `nextConfig` already has an explicit type annotation (`: NextConfig`). The JSDoc `@type` comment is redundant, adds no value, and poses a risk of type divergence if the TS type is updated but the JSDoc is not.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
