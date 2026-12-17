
import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden items-center justify-center gap-3 2xl:flex 2xl:gap-5"
    >
      {NAVIGATION.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap text-sm font-bold text-foreground transition-colors hover:text-primary 2xl:text-base"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
