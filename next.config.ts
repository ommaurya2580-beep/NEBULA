// [Cadence Suggestion] remove redundant or conflicting jsdoc in next-config-ts
// Why: The file uses explicit TypeScript typing (NextConfig) and a .ts extension, so the JSDoc @type annotation is redundant and can confuse tools/developers.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
