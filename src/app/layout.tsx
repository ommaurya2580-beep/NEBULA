// [Cadence Suggestion] Hydration mismatch risk due to rendering client-only components (CanvasWrapper, CustomCursor, etc.) directly in the Server Component root layout.
// Why: In Next.js App Router, `layout.tsx` is a Server Component by default. Rendering components that rely on browser APIs (window, document) or React state (useState, useEffect) like `CustomCursor` and `CanvasWrapper` directly in the server component tree can lead to hydration errors or runtime failures because these APIs are not available during Server-Side Rendering (SSR). These components should be wrapped in a dedicated Client Component boundary to ensure they only initialize on the client side after hydration.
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