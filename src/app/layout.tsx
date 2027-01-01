// [Cadence Suggestion] The RootLayout directly imports and renders four heavy client-dependent components (CanvasWrapper, OverlayManager, CustomCursor, DebugPanel) without using dynamic imports with `ssr: false` or client-side guards. This causes hydration mismatches, console errors, and potential server-side rendering crashes because these components rely on browser-only APIs that are unavailable during SSR.
// Why: Next.js Static Site Generation (SSG) and Server-Side Rendering (SSR) require all components to be safely serializable on the server. `CanvasWrapper` uses `window` and `document` APIs for canvas rendering. `CustomCursor` listens to `mousemove` events. `DebugPanel` accesses `localStorage` or `window.location`. `OverlayManager` manages DOM overlays. Rendering these directly in the root layout forces Next.js to execute browser-specific code on the server, leading to `ReferenceError: window is not defined` or hydration errors when the client bundle attempts to match the server-rendered HTML. The correct pattern is to use `next/dynamic` with `{ ssr: false }` to defer these components entirely to the client side.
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