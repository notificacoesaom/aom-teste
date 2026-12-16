import { NAVIGATION } from "../config/site";

export function Navbar() {
  return (
    <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-5">
      {NAVIGATION.map((item) => (
        <a key={item.href} href={item.href} className="whitespace-nowrap text-sm font-medium text-foreground/75 transition-colors hover:text-primary">
          {item.label}
        </a>
      ))}
    </nav>
  );
}
