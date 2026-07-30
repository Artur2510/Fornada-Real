import { NavLink } from "react-router-dom";
import { Logo } from "./Logo";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 text-sm font-medium tracking-wide transition-colors ${
    isActive ? "text-brand-gold" : "text-brand-cream/80 hover:text-brand-gold"
  }`;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-gold/20 bg-brand-black shadow-md shadow-black/30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6">
        <NavLink to="/" aria-label="Fornada Real — página inicial">
          <Logo className="h-9 w-auto sm:h-11" />
        </NavLink>
        <nav aria-label="Navegação principal" className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/catalogo" className={navLinkClass}>
            Catálogo
          </NavLink>
          <NavLink to="/pedido" className={navLinkClass}>
            Pedidos
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
