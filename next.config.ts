// [Cadence Suggestion] Removed redundant JSDoc type annotation that conflicts with explicit TypeScript interface typing.
// Why: In a TypeScript file (.ts), using a JSDoc @type annotation for a variable that already has an explicit TypeScript type annotation (e.g., `: NextConfig`) is redundant and can cause confusion or type divergence during maintenance. The JSDoc comment provides no additional value in this context and should be removed to adhere to best practices for TypeScript code cleanliness.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
