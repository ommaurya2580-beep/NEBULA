// [Cadence Suggestion] Browser-dependent React components (CanvasWrapper, OverlayManager, CustomCursor, DebugPanel) are statically imported in a Next.js App Router root layout, causing Server-Side Rendering (SSR) crashes due to access of undefined 'window' or 'document' objects.
// Why: Next.js executes layout files on the server. The imported components rely on browser APIs unavailable in Node.js. Static imports force server-side evaluation and execution of this browser-only code, resulting in 'window is not defined' errors. These components must be dynamically imported with the `ssr: false` option and wrapped in a client component to ensure they render only on the client side after hydration.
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