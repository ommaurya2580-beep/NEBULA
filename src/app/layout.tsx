// [Cadence Suggestion] Missing viewport export for Next.js 14+ compliance and incorrect metadata scope.
// Why: Next.js 14+ deprecates viewport properties in `metadata` and requires a separate `viewport` export. The file lacks this export, risking default mobile scaling issues. Additionally, the `metadata` export is currently defined at the module level, but it is not being applied to the layout's `head` tag because it is not passed to the `<html>` element or managed by Next.js's standard metadata injection mechanism via the `Metadata` type in the root layout context without proper export association. However, the most critical and specific Next.js 14+ bug is the missing `viewport` export recommended in the comment but not implemented.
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
