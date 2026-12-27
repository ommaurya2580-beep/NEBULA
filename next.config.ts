// [Cadence Suggestion] Remove redundant JSDoc type annotation
// Why: The file uses TypeScript with explicit typing (`const nextConfig: NextConfig = ...`), making the JSDoc `/** @type {import('next').NextConfig} */` block redundant and a maintenance risk if types diverge.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
