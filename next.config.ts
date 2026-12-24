// [Cadence Suggestion] Remove redundant JSDoc type annotation
// Why: The variable is explicitly typed as `NextConfig` in TypeScript, making the JSDoc `@type` annotation unnecessary. This reduces noise and avoids potential inconsistencies between JSDoc and TypeScript definitions.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
