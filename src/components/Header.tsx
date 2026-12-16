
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
      <div className="container-page flex min-h-20 items-center justify-between gap-5 py-3 lg:min-h-24 lg:gap-8">

        {/* LOGÓTIPO E NOME DA ASSOCIAÇÃO */}
        <a
          href="#/"
          className="flex min-w-0 shrink-0 items-center gap-3"
          aria-label="AOM - Página inicial"
        >
          <img
            src={logo}
            alt="Logótipo AOM"
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />

          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap font-display text-base font-bold text-foreground sm:text-lg lg:text-xl">
              Associação Ornitológica
              <span className="hidden sm:inline"> Montemorense</span>
            </span>

            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
              Desde 2005
            </span>
          </span>
        </a>

        {/* NAVEGAÇÃO PRINCIPAL */}
        <div className="hidden xl:flex flex-1 justify-center">
          <Navbar />
        </div>

        {/* ÁREA DE SÓCIOS E MENU MOBILE */}
        <div className="ml-auto flex shrink-0 items-center gap-3">

          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 lg:px-6 lg:py-3.5 lg:text-base"
          >
            <UserRound className="h-5 w-5" />
            <span className="hidden sm:inline">Área de Sócios</span>
            <span className="sm:hidden">Sócios</span>
          </a>

          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background xl:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* MENU PARA TELEMÓVEIS E TABLETS */}
      {open && (
        <div className="border-t border-border bg-background shadow-lg xl:hidden">
          <nav
            aria-label="Navegação móvel"
            className="container-page flex max-h-[75vh] flex-col overflow-y-auto py-3"
          >
            {NAVIGATION.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-border/60 py-4 text-base font-semibold text-foreground/85 last:border-0 hover:text-primary"
              >
                {item.label}
              </a>
            ))}

            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-base font-bold text-primary-foreground"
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
