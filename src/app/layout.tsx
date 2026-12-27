// [Cadence Suggestion] The root layout is missing the `suppressHydrationWarning` attribute on the `<html>` element, which causes hydration errors when client-side global UI components (CustomCursor, CanvasWrapper) manipulate DOM classes or state.
// Why: In Next.js App Router, components like CustomCursor and CanvasWrapper often manipulate the `<html>` class list or window state on client mount. This results in a mismatch between the server-rendered HTML and the client-rendered HTML, triggering React hydration warnings/errors. Adding `suppressHydrationWarning` to the `<html>` tag is the standard mitigation for root layouts that manage global UI state.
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