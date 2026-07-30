import type { Product } from "../../../types/product";
import type { PurchaseMode } from "../../../types/order";
import { ProductImage } from "../../../components/ProductImage";
import { formatPrice } from "../../../utils/formatPrice";

interface OrderProductRowProps {
  product: Product;
  mode: PurchaseMode;
  quantity: number;
  onModeChange: (mode: PurchaseMode) => void;
  onQuantityChange: (quantity: number) => void;
  onOpenDetail?: (product: Product) => void;
}

export function OrderProductRow({
  product,
  mode,
  quantity,
  onModeChange,
  onQuantityChange,
  onOpenDetail,
}: OrderProductRowProps) {
  const unitLabel = mode === "box" ? `caixa (${product.boxQuantity}un)` : "unidade";
  const price = mode === "box" ? product.boxPrice : product.unitPrice;
  const hasPhoto = Boolean(product.image);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-brand-gold/20 bg-white p-4 shadow-sm transition-colors hover:border-brand-gold/40 sm:flex-row sm:items-center">
      {hasPhoto ? (
        <button
          type="button"
          onClick={() => onOpenDetail?.(product)}
          aria-label={`Ver foto e descrição de ${product.name}`}
          className="block shrink-0 cursor-zoom-in"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            className="h-16 w-16 rounded-lg"
          />
        </button>
      ) : (
        <ProductImage
          src={product.image}
          alt={product.name}
          className="h-16 w-16 shrink-0 rounded-lg"
        />
      )}

      <div className="flex-1">
        <h3 className="font-display font-semibold text-brand-brown-dark">{product.name}</h3>
        <p className="text-xs text-brand-brown/70">
          {product.weightGrams}g · {formatPrice(price)} / {unitLabel}
        </p>
      </div>

      <div
        role="radiogroup"
        aria-label={`Modo de compra — ${product.name}`}
        className="flex overflow-hidden rounded-full border border-brand-gold/30 text-xs"
      >
        <button
          type="button"
          role="radio"
          aria-checked={mode === "box"}
          onClick={() => onModeChange("box")}
          className={`min-h-9 px-3 font-medium transition-colors ${
            mode === "box"
              ? "bg-brand-black text-brand-gold"
              : "bg-transparent text-brand-brown hover:bg-brand-gold/10"
          }`}
        >
          Caixa fechada
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mode === "unit"}
          onClick={() => onModeChange("unit")}
          className={`min-h-9 px-3 font-medium transition-colors ${
            mode === "unit"
              ? "bg-brand-black text-brand-gold"
              : "bg-transparent text-brand-brown hover:bg-brand-gold/10"
          }`}
        >
          Unidades avulsas
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Diminuir quantidade de ${product.name}`}
          onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-cream text-brand-brown-dark hover:bg-brand-gold-light"
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={quantity}
          onChange={(e) => onQuantityChange(Math.max(0, Number(e.target.value) || 0))}
          aria-label={`Quantidade de ${product.name}`}
          className="h-9 w-14 rounded-md border border-brand-gold/30 text-center"
        />
        <button
          type="button"
          aria-label={`Aumentar quantidade de ${product.name}`}
          onClick={() => onQuantityChange(quantity + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-cream text-brand-brown-dark hover:bg-brand-gold-light"
        >
          +
        </button>
      </div>
    </div>
  );
}
