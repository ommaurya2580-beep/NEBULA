// [Cadence Suggestion] Missing suppressHydrationWarning attribute on the <html> tag causes hydration mismatch errors when client-side components modify root attributes.
// Why: The file imports components like CustomCanvas or OverlayManager that typically manipulate the document root's classes or attributes (e.g., class lists for dark mode or cursor variants). During Next.js hydration, if the client-side DOM state differs even slightly from the server-rendered HTML, React throws hydration mismatch warnings. Because <CustomCursor /> and other UI overlays are global and modify root styles, adding suppressHydrationWarning to the <html> tag is necessary to silence these expected mismatches.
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