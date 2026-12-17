
import { useEffect, useState } from "react";

import {
  Menu,
  X,
  UserRound,
} from "lucide-react";

import logo from "@/assets/aom.png";

import { Navbar } from "./Navbar";
import { NAVIGATION, PORTAL_URL } from "../config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const closeMenu = () => setOpen(false);

    window.addEventListener("hashchange", closeMenu);

    return () => {
      window.removeEventListener("hashchange", closeMenu);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-background/95 shadow-md backdrop-blur-md"
          : "border-border/40 bg-background/95 backdrop-blur-md"
      }`}
    >

      {/* Cabeçalho principal */}
      <div className="container-page flex min-h-20 items-center gap-2 py-3 sm:gap-4 lg:min-h-24 lg:gap-8">

        {/* Logótipo e identificação */}
        <a
          href="#/"
          aria-label="AOM - Página inicial"
          className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-initial"
        >

          <img
            src={logo}
            alt="Logótipo da Associação Ornitológica Montemorense"
            className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />

          <span className="flex min-w-0 flex-col leading-tight">

            <span className="font-display text-sm font-bold leading-tight text-foreground sm:text-lg lg:text-xl">
              <span className="sm:hidden">
                Associação Ornitológica
              </span>

              <span className="hidden sm:inline">
                Associação Ornitológica Montemorense
              </span>
            </span>

            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-xs sm:tracking-[0.22em]">
              Desde 2005
            </span>

          </span>
        </a>

        {/* Navegação para computador */}
        <div className="hidden flex-1 justify-center xl:flex">
          <Navbar />
        </div>

        {/* Área de sócios e menu */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Área de Sócios */}
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 sm:px-5 lg:h-12 lg:px-6 lg:text-base"
          >
            <UserRound className="h-5 w-5 shrink-0" />

            <span className="hidden sm:inline">
              Área de Sócios
            </span>

            <span className="sm:hidden">
              Sócios
            </span>
          </a>

          {/* Botão do menu móvel */}
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground shadow-sm transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

        </div>
      </div>

      {/* Menu móvel e tablet */}
      {open && (
        <div
          id="menu-mobile"
          className="border-t border-border bg-background shadow-lg xl:hidden"
        >

          <nav
            aria-label="Navegação móvel"
            className="container-page flex max-h-[75vh] flex-col overflow-y-auto py-3"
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

            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-base font-bold text-primary-foreground transition hover:bg-primary/90"
            >
              <UserRound className="h-5 w-5" />
              Área de Sócios
            </a>

          </nav>
        </div>
      )}

    </header>
  );
}
