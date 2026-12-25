// [Cadence Suggestion] Redundant JSDoc type annotation
// Why: The code explicitly uses TypeScript typings (`import type { NextConfig }` and `const nextConfig: NextConfig`). The JSDoc `@type {import('next').NextConfig}` comment is redundant, adds noise, and creates a risk of inconsistency if the type alias changes. It should be removed to rely on the compiler's static type checking.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
