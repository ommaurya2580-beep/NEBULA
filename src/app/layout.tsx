// [Cadence Suggestion] Missing suppressHydrationWarning on <html> tag causes hydration mismatches with client-side global UI components like CustomCursor and CanvasWrapper.
// Why: Global interactive components (CanvasWrapper, CustomCursor) manipulate the DOM or window state on the client side. In Next.js App Router, if the client-rendered HTML differs even slightly from the server-rendered HTML due to timing or dynamic class injections on the <html> tag, React throws hydration errors. Adding suppressHydrationWarning is the standard fix for root layouts with global UI state.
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