// [Cadence Suggestion] Missing suppressHydrationWarning on the <html> element causes React hydration warnings/errors when client-side components like CanvasWrapper or CustomCursor mutate the DOM attributes.
// Why: Client-side enhancements often modify the document element (e.g., adding classes like 'cursor-none' or toggling states) before or during hydration. Since the server-rendered HTML differs from the initial client state due to these direct DOM manipulations, Next.js App Router triggers hydration mismatch warnings. Suppressing the warning on the root <html> tag resolves this specific class of hydration issues without masking other react-driven mismatches.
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