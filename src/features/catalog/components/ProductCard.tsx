import type { Product } from "../../../types/product";
import { ProductImage } from "../../../components/ProductImage";
import { formatPrice } from "../../../utils/formatPrice";

interface ProductCardProps {
  product: Product;
  onOpenDetail?: (product: Product) => void;
}

export function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const hasPhoto = Boolean(product.image);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-gold/25 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-gold hover:shadow-lg hover:shadow-brand-gold/15">
      <div className="h-1 w-full bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold" />

      {hasPhoto ? (
        <button
          type="button"
          onClick={() => onOpenDetail?.(product)}
          aria-label={`Ver foto e descrição de ${product.name}`}
          className="block cursor-zoom-in"
        >
          <ProductImage src={product.image} alt={product.name} className="aspect-square w-full" />
        </button>
      ) : (
        <ProductImage src={product.image} alt={product.name} className="aspect-square w-full" />
      )}

      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="inline-flex w-fit items-center rounded-full border border-brand-gold/40 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-brand-brown">
          {product.type === "doce" ? "Doce" : "Salgado"} · {product.weightGrams}g
        </span>
        <h3 className="font-display text-lg font-semibold text-brand-brown-dark">
          {product.name}
        </h3>

        <div className="mt-auto flex items-end justify-between border-t border-brand-gold/15 pt-3">
          <div>
            <p className="text-xs text-brand-brown/70">Unidade</p>
            <p className="font-semibold text-brand-brown-dark">
              {formatPrice(product.unitPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-brand-brown/70">Caixa ({product.boxQuantity}un)</p>
            <p className="font-display font-semibold text-brand-gold">
              {formatPrice(product.boxPrice)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
