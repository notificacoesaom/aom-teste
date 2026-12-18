
import { useEffect, useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import logo from "@/assets/aom.png";

import { Navbar } from "./Navbar";
import { NAVIGATION, PORTAL_URL } from "../config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => setOpen(false);

    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-background/95 shadow-md backdrop-blur-md"
          : "border-border/40 bg-background/95 backdrop-blur-md"
      }`}
    >
      {/* Primeira linha: logótipo e nome */}
      <div className="container-page flex min-h-[76px] items-center justify-between gap-3 py-3 lg:min-h-20">
        <a
          href="#/"
          aria-label="AOM - Página inicial"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <img
            src={logo}
            alt="Logótipo da Associação Ornitológica Montemorense"
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />

          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-display text-sm font-bold leading-snug text-foreground sm:text-base lg:text-xl">
              Associação Ornitológica Montemorense
            </span>

            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
              Desde 2005
            </span>
          </span>
        </a>

        {/* Área de sócios no computador */}
        <a
          href={PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 2xl:inline-flex"
        >
          <UserRound className="h-6 w-6" />
          Área de Sócios
        </a>
      </div>

      {/* Segunda linha: navegação no computador */}
      <div className="hidden border-t border-border/60 2xl:block">
        <div className="container-page flex min-h-14 items-center justify-center">
          <Navbar />
        </div>
      </div>

      {/* Segunda linha: botões no telemóvel e tablet */}
      <div className="border-t border-border/60 2xl:hidden">
        <div className="container-page grid grid-cols-2 gap-3 py-3">
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-bold text-foreground shadow-sm transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            {open ? "Fechar" : "Menu"}
          </button>

          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            <UserRound className="h-5 w-5 shrink-0" />
            Área de Sócios
          </a>
        </div>
      </div>

      {/* Menu móvel e tablet */}
      {open && (
        <div
          id="menu-mobile"
          className="border-t border-border bg-background shadow-lg 2xl:hidden"
        >
          <nav
            aria-label="Navegação móvel"
            className="container-page flex max-h-[65vh] flex-col overflow-y-auto py-2"
          >
            {NAVIGATION.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-4 text-base font-semibold text-foreground transition hover:text-primary last:border-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
