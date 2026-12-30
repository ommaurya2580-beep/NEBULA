// [Cadence Suggestion] Critical rendering stability issue: `CanvasWrapper` is a stateful client component (implied by typical canvas usage) rendered directly in the root App Router layout, causing hydration mismatches or unstable re-renders if context or window access occurs during initial server render.
// Why: In Next.js App Router, the root `layout.tsx` renders on the server. Including interactive client components like `CanvasWrapper`, `CustomCursor`, or `DebugPanel` directly in the root layout without a dedicated client context wrapper (`<ClientComponent />`) or checking for `typeof window !== 'undefined'` inside them can lead to hydration errors. Specifically, `CanvasWrapper` likely uses `useRef` or `useEffect` for canvas context; if it attempts to access `window` or `navigator` during the initial render phase (even if inside a hook, the component tree itself is mounted on the server), it may fail or cause inconsistency. More critically, `CustomCursor` and `CanvasWrapper` should strictly be mounted in a client-side environment. The standard pattern is to create a separate client-side wrapper component that imports these, ensuring the server renders only the `<html>` and `<body>` tags with safe, static children (or `children` from route segments). By keeping heavy client-only UI out of the root layout tree, we ensure clean hydration and prevent potential crashes in edge cases where browser APIs are accessed too early.
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CanvasWrapper } from "../components/canvas/CanvasWrapper";
import { DebugPanel } from "../ui/DebugPanel";
import { OverlayManager } from "../components/ui/OverlayManager";
import { CustomCursor } from "../components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "PROJECT NEBULA",
  description: "A premium interactive real-time experience platform.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-black text-white overflow-hidden">
        <CanvasWrapper />
        
        {/* UI Overlay */}
        <OverlayManager />
        
        <CustomCursor />
        <DebugPanel />
        {children}
      </body>
    </html>
  );
}