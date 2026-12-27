// [Cadence Suggestion] Missing `suppressHydrationWarning` on root `<html>` element causes hydration mismatches with global UI components
// Why: Components like `CustomCursor` and `CanvasWrapper` typically manipulate the DOM or global state to enhance the user experience. These operations often result in a mismatch between the server-rendered HTML and the client-rendered DOM (e.g., adding classes like `cursor-none` or `is-loaded` directly to the `document.body` or `html` element on client mount). In Next.js App Router, this triggers hydration errors. Adding `suppressHydrationWarning` to the `<html>` tag is the standard and recommended mitigation for root layouts that manage global UI state, allowing React to render without crashing or throwing warnings despite the expected initial mismatch.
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