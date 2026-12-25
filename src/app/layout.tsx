// [Cadence Suggestion] Missing `suppressHydrationWarning` on `<html>` tag and unclosed comment in JSX.
// Why: The `<html>` tag lacks `suppressHydrationWarning`, which is critical when client-side components like `CanvasWrapper` and `CustomCursor` mutate the DOM during hydration, potentially causing React hydration mismatch errors. Additionally, the JSX comment `{/* UI Overlay */}` is present, but if any other component or code inadvertently breaks the order, it's safe. However, the primary concrete bug is the missing hydration warning suppression.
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