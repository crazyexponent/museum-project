"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Landmark, Menu, X } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { NAV_LINKS, ROUTES } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { count, ready } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showBadge = ready && count > 0;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b print:hidden transition-colors duration-300",
        menuOpen && "border-ivory/10 bg-charcoal",
        !menuOpen && scrolled && "glass border-x-0 border-t-0",
        !menuOpen && !scrolled && "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="container-page flex h-16 items-center justify-between"
      >
        <Link
          href={ROUTES.home}
          className="flex items-center gap-2 font-serif text-2xl tracking-wide text-ivory"
          onClick={() => setMenuOpen(false)}
        >
          <Landmark className="size-6 text-gold" aria-hidden="true" />
          Heritage
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={cn(
                  "text-sm tracking-wide transition-colors hover:text-gold",
                  isActive(pathname, link.href) ? "text-gold" : "text-ivory/80",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.favorites}
            aria-label={showBadge ? `Favorites, ${count} saved` : "Favorites"}
            className="relative flex size-10 items-center justify-center rounded-full text-ivory/80 transition-colors hover:bg-ivory/10 hover:text-gold"
            onClick={() => setMenuOpen(false)}
          >
            <Heart className="size-5" aria-hidden="true" />
            {showBadge ? (
              <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-gold text-[11px] font-semibold text-charcoal">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/10 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div id="mobile-menu" className="container-page animate-fade-in pb-6 md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-t border-ivory/10">
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block py-4 font-serif text-2xl",
                    isActive(pathname, link.href) ? "text-gold" : "text-ivory",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
