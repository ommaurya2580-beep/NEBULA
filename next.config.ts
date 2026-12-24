// [Cadence Suggestion] Remove redundant JSDoc type annotation to prevent conflicts with explicit TypeScript typing.
// Why: The file uses a TypeScript (.ts) extension and explicitly types `nextConfig` with `: NextConfig`, making the preceding JSDoc `@type` comment entirely redundant and potentially confusing.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
