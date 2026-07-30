import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import type { Product } from "../../types/product";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { Button } from "../../components/Button";

export function CatalogPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <main>
      <header className="bg-brand-black px-4 py-10 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-brand-gold sm:text-4xl">
          Catálogo de Biscoitos
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-brand-cream/80">
          Biscoitos artesanais de São Tiago-MG, disponíveis por unidade ou em caixa fechada
          (60 unidades) para revenda.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOpenDetail={setSelectedProduct} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/pedido">
            <Button variant="primary">Fazer Pedido pelo WhatsApp</Button>
          </Link>
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </main>
  );
}
