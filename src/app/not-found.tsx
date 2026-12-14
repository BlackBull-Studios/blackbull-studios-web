import Link from "next/link";
import "@/styles/globals.css";

// Rendered for requests that never reach a locale segment (e.g. unknown API-like paths).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-items-center bg-bg p-8 text-center text-text">
        <div>
          <p className="font-mono text-sm text-muted">404</p>
          <h1 className="mt-3 text-4xl font-semibold">Page not found.</h1>
          <Link className="mt-6 inline-block text-accent-2 underline underline-offset-4" href="/">
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
