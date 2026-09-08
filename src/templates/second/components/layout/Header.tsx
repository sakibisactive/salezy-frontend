import Logo from "./Header/Logo";
import SearchBar from "./Header/SearchBar";
import NavLinks from "./Header/NavLinks";
import HeaderActions from "./Header/HeaderActions";
import MobileMenu from "./Header/MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full shrink-0 border-b border-border/40 bg-surface px-4 py-4 sm:px-8 md:px-12 lg:px-16 xl:px-[120px]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 lg:gap-8">
        {/* Left: Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Middle: SearchBar */}
        <div className="hidden min-w-0 flex-1 max-w-[494px] md:flex">
          <SearchBar />
        </div>

        {/* Right: NavLinks + Actions */}
        <div className="flex items-center gap-6 lg:gap-8">
          <div className="hidden lg:flex">
            <NavLinks />
          </div>
          <div className="flex items-center gap-3">
            <HeaderActions />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
