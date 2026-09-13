import { Logo } from "@/templates/first/components/navbar/Logo";
import { MobileMenu } from "@/templates/first/components/navbar/MobileMenu";
import { MobileMenuButton } from "@/templates/first/components/navbar/MobileMenuButton";
import { NavActions } from "@/templates/first/components/navbar/NavActions";
import { NavLinks } from "@/templates/first/components/navbar/NavLinks";
import { SearchField } from "@/templates/first/components/navbar/SearchField";
import { getNavActions, getPrimaryNavLinks } from "@/templates/first/lib/api/navigationApi";
import type { NavAction, NavLink } from "@/templates/first/types";

interface NavbarProps {
  links?: NavLink[];
  actions?: NavAction[];
}

export async function Navbar({ links: injectedLinks, actions: injectedActions }: NavbarProps = {}) {
  const [links, actions] = await Promise.all([
    injectedLinks ?? getPrimaryNavLinks(),
    injectedActions ?? getNavActions(),
  ]);

  return (
    <header className="w-full bg-surface">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8 xl:px-0">
        <Logo />

        <SearchField className="hidden w-full max-w-[494px] md:flex" />

        <NavLinks links={links} className="hidden xl:flex" />

        <div className="flex items-center gap-3 sm:gap-[18px]">
          <NavActions actions={actions} />
          <MobileMenuButton className="xl:hidden" />
        </div>
      </div>

      <div className="px-4 pb-4 sm:px-6 md:hidden">
        <SearchField className="w-full" />
      </div>

      <MobileMenu links={links} />
    </header>
  );
}
