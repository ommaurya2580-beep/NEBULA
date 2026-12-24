// [Cadence Suggestion] Missing `suppressHydrationWarning` on the `<html>` element causes hydration mismatch errors due to client-side DOM manipulations by CanvasWrapper and CustomCursor.
// Why: The file includes a comment explicitly suggesting to add `suppressHydrationWarning` to the `html` tag to prevent hydration mismatches caused by client-side attributes or manipulations. However, the current `<html>` element does not have this prop. Without it, React will throw hydration warnings/errors on the first render if the client DOM differs from the server-rendered HTML, which is highly likely given the use of a custom cursor and canvas wrapper that often modify the DOM on mount.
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