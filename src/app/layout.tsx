// [Cadence Suggestion] Missing `suppressHydrationWarning` on the `<html>` tag causes hydration mismatches when dynamic classes or attributes are applied by client-side scripts or CSS-in-JS libraries before the first paint, as is common with canvas-based or interactive layouts.
// Why: The `RootLayout` renders a static `<html>` tag without `suppressHydrationWarning`. Since the layout imports `CanvasWrapper` and `CustomCursor`, it is highly likely that client-side effects modify the DOM (e.g., adding classes for theme detection, color scheme, or GPU acceleration flags) immediately upon hydration. Without suppressing the warning, React will log hydration mismatch errors in the console and potentially cause visual flickering or broken interactions in production. Adding `suppressHydrationWarning` is the standard Next.js mitigation for static SSR tags that receive dynamic client-side updates.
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