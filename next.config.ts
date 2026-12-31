// [Cadence Suggestion] Redundant JSDoc @type annotation in a TypeScript file.
// Why: The file uses TypeScript (.ts) and explicitly types `nextConfig` as `NextConfig`. The additional JSDoc `@type` annotation is unnecessary, duplicates type information, and risks divergence if types are updated in only one place, violating DRY principles for typing.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
