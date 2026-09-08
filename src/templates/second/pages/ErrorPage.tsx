"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6 lg:px-[120px]">
      <h1 className="text-2xl leading-[28.8px] font-bold text-ink">Something went wrong</h1>
      <p className="text-base leading-6 text-body">
        We could not load this page. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="flex items-center justify-center rounded-lg border border-brand/40 bg-brand px-8 py-4 text-base leading-6 font-semibold text-surface-soft"
      >
        Try again
      </button>
    </section>
  );
}
