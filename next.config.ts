// [Cadence Suggestion] Redundant JSDoc type annotation conflict with explicit TypeScript typing
// Why: The code declares `nextConfig` with an explicit TypeScript type annotation (`: NextConfig`) while simultaneously providing a JSDoc `@type` comment. In a `.ts` file, the explicit annotation takes precedence, making the JSDoc redundant and potentially confusing for static analysis tools or developers expecting JSDoc-only workflows. It creates a mismatch between the declared intent (JSDoc) and the actual type system (TS).
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
