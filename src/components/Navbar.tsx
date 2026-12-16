
import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden xl:flex items-center gap-6"
    >
      {NAVIGATION.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap text-base lg:text-lg font-semibold text-foreground/90 transition-colors hover:text-primary"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
