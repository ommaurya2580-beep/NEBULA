// [Cadence Suggestion] Replace direct client component imports in root layout with a dedicated client-side wrapper to ensure clean hydration and prevent server-side rendering errors for components relying on browser APIs.
// Why: The root `layout.tsx` in Next.js App Router is a Server Component. While it can render Client Components, it is a best practice and sometimes a requirement for stability to wrap interactive, stateful, or browser-API-heavy components (like `CanvasWrapper`, `CustomCursor`, etc.) in a dedicated Client Component wrapper. This ensures that the heavy lifting and any `useState`/`useEffect` logic associated with these UI overlays are encapsulated on the client side, simplifying the server render tree to just the HTML structure and the `children`. Specifically, `CanvasWrapper` and `CustomCursor` often rely on `window` or `document` objects which are not available during SSR. While Next.js handles some of this automatically for simple cases, explicitly separating them into a `ClientProviders` or `ClientLayout` component prevents hydration mismatches and potential runtime errors if these components access browser globals too early in the component lifecycle or if the server tries to simulate their behavior.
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