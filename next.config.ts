// [Cadence Suggestion] Redundant and conflicting JSDoc annotation for a TypeScript file
// Why: The JSDoc comment `@type {import('next').NextConfig}` is redundant because the variable is already explicitly typed with `const nextConfig: NextConfig`. In a `.ts` file, using JSDoc for typing is non-standard and can cause conflicts or confusion for linters and IDEs.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
