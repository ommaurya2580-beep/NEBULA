// [Cadence Suggestion] Missing `viewport` export required for Next.js 14+ compliance. Mobile browsers default to a zoomable viewport if `viewport` is not explicitly set via a separate export, causing bad UX on responsive canvas applications.
// Why: In Next.js 14, `viewport` properties (like width, initialScale, etc.) were moved from `metadata` to a standalone `viewport` export. The provided code only exports `metadata` but lacks the `viewport` export. This results in the browser using its default viewport settings (often allowing user scaling/zooming), which is typically undesirable for interactive canvas experiences that require precise 1:1 pixel mapping or specific mobile scaling behaviors. Furthermore, without `initialScale: 1, userScalable: false`, mobile users may experience broken layouts or unintended pinch-zoom interactions with the CanvasWrapper and CustomCursor components.
import type { Metadata } from "next";
import "./globals.css";
import { CanvasWrapper } from "../components/canvas/CanvasWrapper";
import { DebugPanel } from "../ui/DebugPanel";
import { OverlayManager } from "../components/ui/OverlayManager";
import { CustomCursor } from "../components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "PROJECT NEBULA",
  description: "A premium interactive real-time experience platform.",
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
