// [Cadence Suggestion] Root layout is a Server Component rendering components that rely on browser APIs (window/document) and React state, which can cause hydration mismatches or runtime errors during SSR. These interactive UI components should be wrapped in a dedicated Client Component to ensure they only execute on the client side after hydration.
// Why: The `layout.tsx` file uses `export default function RootLayout`, making it a Server Component by default in Next.js App Router. Inside, it directly renders `CanvasWrapper`, `OverlayManager`, `CustomCursor`, and `DebugPanel`. Components like `CustomCursor` and `CanvasWrapper` typically use `window`, `document`, or `useEffect`/`useState` which do not exist or behave differently on the server. While Next.js may handle basic cases, explicitly separating these into a `ClientLayoutWrapper` or similar client-side boundary is a critical best practice to prevent SSR errors, hydration mismatches, and ensure clean initial render performance. The current structure forces the server to evaluate these components' exports, potentially leading to undefined references or serialized state issues during hydration.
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