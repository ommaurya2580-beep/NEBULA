// [Cadence Suggestion] The `<html>` element in a Next.js App Router root layout is missing the dynamic `className` support or specific metadata required for consistent styling if global CSS relies on data attributes, but more critically, the provided code snippet includes a comment suggesting `suppressHydrationWarning` was added, yet the actual code does NOT include it. This mismatch between the diagnostic/comment and the implementation leads to hydration errors as described in the comment.
// Why: The comment explicitly states that `suppressHydrationWarning` was added to prevent hydration mismatches caused by `CanvasWrapper` and `CustomCursor`. However, the actual JSX for the `<html>` tag does not include `suppressHydrationWarning`. This will result in the hydration errors the comment claims to fix.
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