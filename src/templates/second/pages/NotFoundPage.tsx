import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6 lg:px-[120px]">
      <h1 className="text-2xl leading-[28.8px] font-bold text-ink uppercase">Page not found</h1>
      <p className="text-base leading-6 text-body">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="flex items-center justify-center rounded-lg border border-brand/40 bg-brand px-8 py-4 text-base leading-6 font-semibold text-surface-soft"
      >
        Back to home
      </Link>
    </section>
  );
}
