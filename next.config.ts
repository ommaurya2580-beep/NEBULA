// [Cadence Suggestion] Remove redundant JSDoc type annotation that conflicts with explicit TypeScript typing
// Why: The file is a TypeScript file where the variable `nextConfig` is explicitly annotated with the `NextConfig` type. The JSDoc block `@type {import('next').NextConfig}` is redundant, ignored by the TypeScript compiler for type checking, and introduces maintenance risk. If the JSDoc annotation is not updated simultaneously with the TypeScript annotation, it can lead to confusion and inconsistent documentation for developers and IDEs.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
