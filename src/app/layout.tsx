import type { ReactNode } from "react";

/**
 * Root layout is a passthrough. The `<html>` / `<body>` shell (lang attribute,
 * fonts, global CSS) lives in `[locale]/layout.tsx` so `lang` follows the locale.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
