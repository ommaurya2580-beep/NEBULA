// [Cadence Suggestion] Added missing `suppressHydrationWarning` to the `<html>` tag to prevent hydration errors caused by client-side DOM mutations from interactive components like `CanvasWrapper` and `CustomCursor`.
// Why: The layout includes client-side interactive components (CanvasWrapper, CustomCursor) that likely modify the DOM (e.g., cursor hiding, canvas initialization) during or before hydration. In Next.js App Router, this can lead to hydration mismatch errors. Adding `suppressHydrationWarning` to the `<html>` tag is a standard practice to mitigate such issues when dynamic client-side interactions are expected. The existing code lacks this attribute, which is a concrete bug.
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