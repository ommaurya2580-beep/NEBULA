// [Cadence Suggestion] Removed redundant JSDoc @type annotation
// Why: In a TypeScript file (.ts), using a JSDoc `@type` annotation is redundant when the variable already has an explicit TypeScript type annotation (`const nextConfig: NextConfig`). This violates DRY principles and creates a risk of type divergence if one annotation is updated but not the other.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
