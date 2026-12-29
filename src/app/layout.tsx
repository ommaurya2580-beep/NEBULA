// [Cadence Suggestion] Missing `suppressHydrationWarning` on the `<html>` tag risks hydration mismatch warnings when client components (like CustomCursor or OverlayManager) manipulate root attributes or classes during client-side rendering.
// Why: Next.js apps using client-side scripts or state that modify the `<html>` or `<body>` tags (e.g., adding classes, changing data attributes, or adjusting styles) can cause React hydration mismatches because the server-rendered HTML does not account for these client-side changes. Adding `suppressHydrationWarning` to the `<html>` tag suppresses these warnings and prevents potential error logs during hydration.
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