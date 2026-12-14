// [Cadence Suggestion] Missing `viewport` export in Next.js 14+ root layout causes default pinch-to-zoom behavior, leading to coordinate desynchronization in interactive canvas applications.
// Why: Next.js 14 requires an explicit `viewport` export to properly manage mobile browser behaviors. Without it, the default `user-scalable=yes` and `initial-scale=1` remain active. This allows users to pinch-to-zoom on mobile devices, which changes the CSS pixel ratio relative to the logical display. In an interactive canvas application, this causes a mismatch between touch event coordinates and the canvas rendering context, breaking interaction mapping and causing visual glitches.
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
