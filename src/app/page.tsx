// [Cadence Suggestion] Add JSDoc documentation to the exported Home component
// Why: Every exported React component should have explicit JSDoc documentation to clarify its purpose, especially when it returns null and relies on side-effects in layout files for actual rendering.
export default function Home() {
  // The actual experience is rendered via NebulaCanvas and OverlayManager in layout.tsx.
  // We keep this empty so Next.js router is happy.
  return null;
}
