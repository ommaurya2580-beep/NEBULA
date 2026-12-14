// [Cadence Suggestion] Missing `viewport` export triggers Next.js 14+ console warnings and results in default pinch-to-zoom behavior, causing coordinate desynchronization issues in interactive canvas applications.
// Why: Next.js 14+ requires an explicit `viewport` export to manage mobile browser behaviors such as `user-scalable` and `initial-scale`. As indicated by the code comment, the absence of this export allows the default pinch-to-zoom functionality to remain active. In an interactive canvas application, this leads to a mismatch between CSS pixels and logical pixels when a user zooms, breaking the interaction mapping.
import type { Metadata } from "next";
import "./globals.css";
import { CanvasWrapper } from "../components/canvas/CanvasWrapper";
import { DebugPanel } from "../ui/DebugPanel";
import { OverlayManager } from "../components/ui/OverlayManager";
import { CustomCursor } from "../components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "PROJECT NEBULA",
  description: "A premium interactive real-time experience platform.",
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
