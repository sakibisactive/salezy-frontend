export default function FirstLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-template="first" className="min-h-full font-public-sans bg-surface text-ink-80">
      {children}
    </div>
  );
}
