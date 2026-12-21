// [Cadence Suggestion] Removed redundant JSDoc type annotation from a TypeScript file.
// Why: The file is TypeScript (.ts) and already explicitly types `nextConfig` as `NextConfig`. The JSDoc comment `/** @type {import('next').NextConfig} */` is redundant, adds noise, and is unnecessary in modern TS contexts, potentially causing confusion about the type source of truth.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
