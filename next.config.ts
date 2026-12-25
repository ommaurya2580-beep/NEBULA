// [Cadence Suggestion] Remove redundant JSDoc type annotation to prevent type inconsistency.
// Why: The explicit TypeScript type annotation `: NextConfig` already handles typing. The JSDoc block is unnecessary noise and creates a maintenance risk where the JSDoc type and the TS type could diverge.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
