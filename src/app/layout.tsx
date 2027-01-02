// [Cadence Suggestion] The RootLayout directly imports and renders browser-dependent components (CanvasWrapper, OverlayManager, CustomCursor, DebugPanel) without SSR protection, causing 'window is not defined' errors during server-side rendering.
// Why: Next.js executes the layout file on the server. Components like CanvasWrapper and CustomCursor rely on browser APIs (window, document, mouse events) which do not exist in the Node.js environment. Using static imports forces these modules to load on the server, leading to immediate crashes or hydration mismatches. These components must be loaded dynamically with `ssr: false` to ensure they only initialize in the browser.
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