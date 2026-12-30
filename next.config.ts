// [Cadence Suggestion] Remove redundant JSDoc type annotation from TypeScript configuration file
// Why: The file is a TypeScript module (.ts) and the variable `nextConfig` is already explicitly typed as `NextConfig`. The JSDoc annotation is redundant, violates typical TypeScript linter rules, and risks type divergence.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
