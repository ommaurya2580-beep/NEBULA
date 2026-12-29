// [Cadence Suggestion] Remove redundant JSDoc type annotation
// Why: The explicit TypeScript type annotation `: NextConfig` already enforces the type, making the JSDoc `@type` block redundant and prone to type divergence if updated independently.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
