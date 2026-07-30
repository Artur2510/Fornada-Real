import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import type { Product } from "../../types/product";
import { ProductCard } from "../catalog/components/ProductCard";
import { ProductDetailModal } from "../catalog/components/ProductDetailModal";
import { Button } from "../../components/Button";

export function ProductsPreview() {
  const preview = products.slice(0, 4);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section aria-labelledby="produtos-heading" className="px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2
            id="produtos-heading"
            className="font-display text-2xl font-bold text-brand-brown-dark sm:text-3xl"
          >
            Nossos Biscoitos
          </h2>
          <p className="mt-2 text-brand-brown">
            Uma prévia do catálogo completo, com doces e salgados artesanais.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {preview.map((product) => (
            <ProductCard key={product.id} product={product} onOpenDetail={setSelectedProduct} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/catalogo">
            <Button variant="secondary">Ver catálogo completo</Button>
          </Link>
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </section>
  );
}
