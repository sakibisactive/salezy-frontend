import Header from "@/templates/second/components/layout/Header";

export default function SecondLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-template="second" className="min-h-full font-public-sans bg-surface text-ink">
      <Header />
      <main className="min-w-0">{children}</main>
    </div>
  );
}
