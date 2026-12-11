// [Cadence Suggestion] Missing JSDoc documentation on the exported NextConfig object
// Why: Without JSDoc comments describing the NextConfig object, future maintainers lack context on custom options or architectural decisions, increasing onboarding time and the risk of misconfiguration.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
