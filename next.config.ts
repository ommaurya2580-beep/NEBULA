// [Cadence Suggestion] Redundant JSDoc type annotation conflicts with TypeScript syntax
// Why: The file is a TypeScript file (`.ts`) where the variable `nextConfig` is already explicitly typed using the `: NextConfig` syntax. The JSDoc comment `@type {import('next').NextConfig}` is redundant at best and potentially confusing at worst, as it duplicates type information already present in the code structure. This redundancy creates a maintenance burden and a risk of type divergence if one annotation is updated and the other is not. It does not add value in a `.ts` context and should be removed to keep the code clean and single-sourced for type definitions.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
