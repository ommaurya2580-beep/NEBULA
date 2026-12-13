// [Cadence Suggestion] Missing `viewport` export causing default mobile zooming behavior in Next.js 14+.
// Why: In Next.js 14 and later, viewport configuration must be exported separately from metadata. Without an explicit `viewport` export setting `userScalable: false` and `initialScale: 1`, mobile browsers will allow pinch-to-zoom by default. This causes critical UI/UX issues for interactive canvas applications that require precise pointer-to-pixel mapping, as user zooming desynchronizes the visual canvas from touch input coordinates.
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
