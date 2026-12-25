// [Cadence Suggestion] Redundant JSDoc comment for `NextConfig` type
// Why: The JSDoc block `@type {import('next').NextConfig}` is redundant because the variable is already explicitly annotated with `: NextConfig`. This creates unnecessary noise and a potential maintenance risk where the JSDoc annotation and the TypeScript annotation could diverge if one is updated and the other is not.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
