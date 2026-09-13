import { getHeaderData } from "@/templates/second/lib/api/navigation";
import type { HeaderData } from "@/templates/second/types/nav";
import Logo from "./Header/Logo";
import NavLinks from "./Header/NavLinks";
import HeaderActions from "./Header/HeaderActions";
import MobileMenu from "./Header/MobileMenu";

interface HeaderProps {
  /** Inject navigation data; omit to self-fetch from the API bridge. */
  data?: HeaderData;
  className?: string;
}

/**
 * Server component so navigation can come from the backend. Its interactive
 * children stay client components and receive everything as props.
 */
export default async function Header({ data, className = "" }: HeaderProps) {
  const header = data ?? (await getHeaderData());

  return (
    <header
      className={`sticky top-0 z-40 w-full shrink-0 border-b border-border/40 bg-surface px-4 py-4 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6">
        <div className="shrink-0">
          <Logo />
        </div>

        <div className="flex items-center gap-6 lg:gap-8">
          <div className="hidden md:flex items-center">
            <NavLinks links={header.navLinks} />
          </div>

          <div className="flex items-center gap-3">
            <HeaderActions
              quickCategories={header.quickCategories}
              searchPlaceholder={header.searchOverlayPlaceholder}
              accountHref={header.accountHref}
              cartHref={header.cartHref}
              wishlistHref={header.wishlistHref}
            />
            <MobileMenu links={header.navLinks} accountHref={header.accountHref} wishlistHref={header.wishlistHref} />
          </div>
        </div>
      </div>
    </header>
  );
}
