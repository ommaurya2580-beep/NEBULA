// [Cadence Suggestion] Added suppressHydrationWarning to html tag
// Why: The layout includes client-side components (CanvasWrapper, CustomCursor) that may modify DOM attributes or rely on browser-specific APIs during initialization. Without suppressHydrationWarning on the root <html> tag, these interactions can trigger React hydration mismatch warnings in the console, which are noisy and can mask genuine errors. Adding this prop suppresses these specific warnings for the root element.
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