// [Cadence Suggestion] Remove redundant JSDoc annotation from typed TypeScript configuration
// Why: The variable nextConfig already has an explicit TypeScript type annotation (: NextConfig). The accompanying JSDoc comment is redundant, creates maintenance overhead, and risks type divergence.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
