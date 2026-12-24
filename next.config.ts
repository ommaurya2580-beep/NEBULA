// [Cadence Suggestion] Remove redundant JSDoc type annotation
// Why: The variable is explicitly typed as `NextConfig` in TypeScript, making the JSDoc `@type` annotation redundant. Additionally, the JSDoc import path `'next'` is slightly inconsistent with the explicit type import `from 'next'` at the top of the file, which can confuse IDEs and static analysis tools.
import type { NextConfig } from "next";

/**
 * @type {import('next').NextConfig}
 */
const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
