// [Cadence Suggestion] Redundant JSDoc type annotation conflicting with explicit TypeScript annotation
// Why: The variable `nextConfig` is explicitly typed with `: NextConfig`. The JSDoc block `@type {import('next').NextConfig}` is redundant in a TS file and creates a maintenance risk where the two annotations could diverge. JSDoc type hints are primarily for JavaScript files or for consuming editors in JS contexts, but when a native TS type is present, the JSDoc is ignored by the TS compiler and adds clutter.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
