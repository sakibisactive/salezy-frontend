"use client";

import SecondError from "@/templates/second/pages/ErrorPage";
import SecondLayout from "@/templates/second/layout";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SecondLayout>
      <SecondError error={error} reset={reset} />
    </SecondLayout>
  );
}
