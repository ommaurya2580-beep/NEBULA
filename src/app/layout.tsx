// [Cadence Suggestion] Missing suppressHydrationWarning on <html> tag despite dynamic client-side components (CanvasWrapper, CustomCursor) which cause DOM mutations during hydration, leading to React hydration errors in Next.js App Router.
// Why: The layout renders client-side interactive components (CanvasWrapper, CustomCursor) that likely modify the DOM (e.g., cursor hiding, canvas initialization) before or during hydration. Next.js App Router requires `suppressHydrationWarning` on the `<html>` or `<body>` tag when such dynamic client-side interactions occur to prevent hydration mismatch errors. The existing comment in the file even hints at this contradiction, confirming the missing prop is a bug.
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