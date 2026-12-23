// [Cadence Suggestion] Missing suppressHydrationWarning on root html tag despite client-side DOM manipulation by CanvasWrapper and CustomCursor.
// Why: The code comment explicitly states that 'suppressHydrationWarning' was added to suppress hydration mismatch warnings caused by client-side components (CanvasWrapper, CustomCursor) modifying the DOM or using browser-specific APIs during initialization. However, the actual <html> JSX tag in the 'RootLayout' component does not include the 'suppressHydrationWarning' prop. This discrepancy leads to React logging hydration mismatch errors in the production console, which can mask genuine bugs and degrade developer experience.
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