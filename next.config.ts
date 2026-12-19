// [Cadence Suggestion] Removed redundant JSDoc type annotation in TypeScript file
// Why: The file is a TypeScript file (.ts) and already uses a proper TypeScript type annotation (`const nextConfig: NextConfig`). The JSDoc comment `/** @type {import('next').NextConfig} */` is redundant and outdated for TypeScript files, potentially causing confusion or conflicting type information.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
