import type { ReactNode } from "react";

// The real root layout lives in app/[locale]/layout.tsx so <html lang> matches the route.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
