// [Cadence Suggestion] Removed redundant JSDoc type annotation to clean up TypeScript file.
// Why: The file is a TypeScript module (`.ts`) that already imports the `NextConfig` type and explicitly annotates the `nextConfig` constant. The JSDoc `@type` block is redundant syntax for JavaScript type-checking, adds visual noise, and is unnecessary in a fully typed TS context, potentially confusing developers regarding the source of truth for types.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
