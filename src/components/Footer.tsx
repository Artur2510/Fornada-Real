import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { WHATSAPP_NUMBER } from "../utils/whatsapp";

export function Footer() {
  const displayPhone = WHATSAPP_NUMBER.replace(
    /^55(\d{2})(\d{5})(\d{4})$/,
    "+55 ($1) $2-$3",
  );

  return (
    <footer className="bg-brand-black text-brand-cream/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo className="h-16 w-auto" />
        </div>

        <div>
          <h3 className="mb-3 font-display text-brand-gold">Contato</h3>
          <ul className="space-y-1 text-sm">
            <li>WhatsApp: {displayPhone}</li>
            <li>contato@fornadareal.com.br</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-display text-brand-gold">Navegação</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link to="/" className="hover:text-brand-gold">
                Home
              </Link>
            </li>
            <li>
              <Link to="/catalogo" className="hover:text-brand-gold">
                Catálogo
              </Link>
            </li>
            <li>
              <Link to="/pedido" className="hover:text-brand-gold">
                Pedidos
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-gold/20 px-4 py-4 text-center text-xs text-brand-cream/50 sm:px-6">
        © {new Date().getFullYear()} Fornada Real — Biscoitos artesanais de São Tiago-MG.
      </div>
    </footer>
  );
}
