"use client";

import SecondError from "@/templates/second/pages/ErrorPage";

/**
 * Route error boundary.
 *
 * Intentionally does NOT use the template layout: this is a Client Component,
 * and the template layouts render an async Server Component header, which
 * cannot be rendered from inside a client boundary.
 */
export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-surface font-public-sans text-ink">
      <SecondError error={error} reset={reset} />
    </div>
  );
}
