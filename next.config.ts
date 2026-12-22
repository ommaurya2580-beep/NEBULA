// [Cadence Suggestion] Missing critical production configuration (headers and image optimization) and redundant JSDoc type annotation in TypeScript file.
// Why: The config object is empty, omitting essential security headers (CSP, X-Frame-Options) and image optimization defaults required for production stability. Additionally, using JSDoc `@type` annotations in a TypeScript file is non-standard and redundant; the type is already enforced by the `NextConfig` interface.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
