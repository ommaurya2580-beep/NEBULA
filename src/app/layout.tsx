// [Cadence Suggestion] Missing Viewport export usage for scroll restoration or color scheme in metadata, and the 'userScalable: false' combined with 'maximumScale: 1' is an accessibility anti-pattern that violates WCAG 1.4.4 regarding rescaling text.
// Why: The `viewport` export disables pinch-zoom (`userScalable: false`) and caps scaling at 1. This is a known accessibility defect that prevents users with visual impairments from resizing the site, which is required by WCAG 2.1 Level AA. Additionally, `scrollRestoration` is not specified, which may lead to unexpected behavior on navigation in some browsers, though the primary concrete issue is the accessibility violation.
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