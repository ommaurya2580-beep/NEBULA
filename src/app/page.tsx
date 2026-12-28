// [Cadence Suggestion] Missing JSDoc documentation for the exported component function.
// Why: As a strict maintainer, every exported React component should have explicit JSDoc documentation to clarify its purpose, especially when it returns null and relies on side-effects in layout files for actual rendering. This prevents future developers from mistakenly thinking the page is broken or empty without understanding the architectural intent.
export default function Home() {
  // The actual experience is rendered via NebulaCanvas and OverlayManager in layout.tsx.
  // We keep this empty so Next.js router is happy.
  return null;
}
