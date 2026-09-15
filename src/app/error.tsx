"use client";

import SecondError from "@/templates/second/pages/ErrorPage";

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
