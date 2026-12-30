// [Cadence Suggestion] Remove redundant JSDoc type annotation
// Why: The file is a TypeScript file (.ts) and the `nextConfig` constant is already explicitly typed with `NextConfig`. The JSDoc `@type` annotation is redundant and can lead to type divergence.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
