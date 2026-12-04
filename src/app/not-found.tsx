import Link from "next/link";

import "./globals.css";

/**
 * Fallback for requests that never reach the `[locale]` segment.
 * Locale-aware 404s are rendered by `[locale]/not-found.tsx`.
 */
export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="font-heading text-4xl font-semibold">Page not found</h1>
        <p className="max-w-md text-secondary-text">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/en"
          className="rounded-button bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-dark-saffron"
        >
          Go to homepage
        </Link>
      </body>
    </html>
  );
}
