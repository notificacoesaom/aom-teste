
import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="flex w-full items-center justify-center gap-8"
    >
      {NAVIGATION.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap py-3 text-base font-bold text-foreground transition-colors hover:text-primary"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
