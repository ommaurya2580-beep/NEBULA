// [Cadence Suggestion] Removed redundant JSDoc type annotation in a TypeScript file
// Why: The file is a TypeScript file (.ts) and the `nextConfig` constant is already explicitly typed with `NextConfig`. The JSDoc `@type` annotation duplicates the TypeScript type declaration and creates a risk of type divergence if only one of the annotations is updated. This reduces code clarity and violates DRY principles for type definitions.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
