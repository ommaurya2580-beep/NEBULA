// [Cadence Suggestion] Removed redundant JSDoc @type annotation
// Why: The variable 'nextConfig' is explicitly typed as NextConfig in TypeScript. The JSDoc @type annotation is redundant and can cause inconsistencies if the TypeScript type changes. This reduces noise in the code.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
