import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Logo } from "../components/Logo";
import { AboutSection } from "../features/about/AboutSection";
import { ProductsPreview } from "../features/about/ProductsPreview";

export function HomePage() {
  return (
    <main>
      <section className="bg-brand-black px-4 py-16 text-center text-brand-cream sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <Logo className="mx-auto w-full max-w-xs sm:max-w-sm h-auto" />
          <h1 className="sr-only">Fornada Real</h1>
          <p className="mt-6 text-lg text-brand-cream/90">
            Biscoitos artesanais direto da tradição mineira para o seu ponto de venda.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/catalogo">
              <Button variant="primary" className="w-full sm:w-auto">
                Ver Catálogo
              </Button>
            </Link>
            <Link to="/pedido">
              <Button variant="secondary" className="w-full sm:w-auto">
                Fazer Pedido
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <AboutSection />
      <ProductsPreview />
    </main>
  );
}
