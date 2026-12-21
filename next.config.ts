// [Cadence Suggestion] Redundant JSDoc type annotation in a TypeScript file.
// Why: The file is a TypeScript module (`.ts`) that already declares the variable `nextConfig` with the TypeScript interface `NextConfig`. The additional JSDoc comment `/** @type {import('next').NextConfig} */` is unnecessary and redundant. It adds noise, is not valid JSDoc syntax for type-only assignment in modern TS contexts without specific tooling requirements, and can lead to confusion regarding the source of truth for the type definition.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
