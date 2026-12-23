// [Cadence Suggestion] Removed redundant JSDoc type annotation from next.config.ts
// Why: The JSDoc comment `@type {import('next').NextConfig}` is redundant because the variable `nextConfig` is already explicitly typed as `NextConfig` using TypeScript syntax. In a `.ts` file, mixing JSDoc types with explicit TypeScript types can cause confusion for linters and IDEs and is considered non-standard practice.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
