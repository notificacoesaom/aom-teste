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
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${scrolled ? "border-border bg-background/95 shadow-sm backdrop-blur-md" : "border-transparent bg-background/90 backdrop-blur-md"}`}>
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label="AOM - Página inicial">
          <img src={logo} alt="Logótipo AOM" className="h-10 w-10 shrink-0 object-contain md:h-12 md:w-12" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-sm font-bold text-foreground sm:text-base">Associação Ornitológica Montemorense</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">desde 2005</span>
          </span>
        </a>

        <Navbar />

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 sm:px-4 sm:py-2.5 sm:text-sm">
            <UserRound className="h-4 w-4" />
            <span className="hidden sm:inline">Área de Sócios</span>
            <span className="sm:hidden">Sócios</span>
          </a>
          <button aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background xl:hidden" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background shadow-lg xl:hidden">
          <nav aria-label="Navegação móvel" className="container-page flex max-h-[75vh] flex-col overflow-y-auto py-3">
            {NAVIGATION.map((item) => (
              <a key={item.href} href={item.href} className="border-b border-border/60 py-3 text-sm font-medium text-foreground/85 last:border-0 hover:text-primary">
                {item.label}
              </a>
            ))}
            <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
              <UserRound className="h-4 w-4" /> Área de Sócios
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
