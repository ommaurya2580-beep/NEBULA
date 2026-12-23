// [Cadence Suggestion] Removed redundant JSDoc type annotation that conflicts with explicit TypeScript typing.
// Why: The file extension is `.ts` and the constant `nextConfig` is explicitly typed with `const nextConfig: NextConfig`. The JSDoc `@type {import('next').NextConfig}` is redundant, confusing, and technically incorrect for a TypeScript file, potentially causing linter warnings or misunderstanding of the type source.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
