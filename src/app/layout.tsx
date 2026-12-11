// [Cadence Suggestion] Missing viewport export causes improper mobile rendering and accessibility issues.
// Why: In Next.js App Router, the `viewport` meta tag must be defined via a dedicated `viewport` export. Embedding `themeColor` or `width`/`height` in the `metadata` object is deprecated and often ignored by the compiler for viewport-specific attributes. Without an explicit `viewport` export (e.g., `width=device-width`), mobile devices will not scale the page correctly, resulting in blurry or stretched UI elements, which is a critical rendering bug for interactive experiences like 'PROJECT NEBULA'.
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
