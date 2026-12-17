
import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden items-center gap-5 2xl:flex"
    >
      {NAVIGATION.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap text-base font-semibold text-foreground transition-colors hover:text-primary 2xl:text-lg"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
