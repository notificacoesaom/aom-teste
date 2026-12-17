
import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden items-center gap-4 2xl:flex"
    >
      {NAVIGATION.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap text-sm font-semibold text-foreground/90 transition-colors hover:text-primary"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
