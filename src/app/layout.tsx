// [Cadence Suggestion] Add `suppressHydrationWarning` to the `<html>` tag to prevent hydration mismatch errors caused by client-side DOM modifications before the first paint.
// Why: The application imports `CanvasWrapper` and `CustomCursor`, which likely execute client-side logic to modify DOM attributes (such as adding theme classes or GPU flags) immediately. Since the `<html>` tag is rendered statically on the server without this attribute, React will detect a mismatch between the server-rendered HTML and the client-hydrated DOM (including browser-added attributes like `color-scheme` or runtime-added classes), resulting in console warnings and potential visual flickering.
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