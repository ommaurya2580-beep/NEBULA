// [Cadence Suggestion] Fix NextConfig type casting in TypeScript
// Why: The file uses a TypeScript interface type annotation (`import type { NextConfig } from "next"`) combined with a JSDoc type annotation (`/** @type {import('next').NextConfig} */`). This is redundant and the JSDoc comment is outdated since the file is a TypeScript file (`.ts`), not JavaScript. Removing the JSDoc comment ensures cleaner, idiomatic TypeScript code.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
