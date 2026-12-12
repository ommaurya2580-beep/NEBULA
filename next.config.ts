// [Cadence Suggestion] Missing JSDoc documentation for the exported NextConfig object
// Why: The exported `nextConfig` object lacks JSDoc comments, which reduces clarity for future maintainers regarding the purpose and architectural decisions behind the configuration. This increases onboarding time and the risk of misconfiguration.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
