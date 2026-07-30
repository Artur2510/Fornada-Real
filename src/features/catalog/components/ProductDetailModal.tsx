import type { Product } from "../../../types/product";
import { Modal } from "../../../components/Modal";
import { formatPrice } from "../../../utils/formatPrice";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const headingId = `product-detail-${product.id}`;
  const displayImage = product.fullImage ?? product.image;

  return (
    <Modal onClose={onClose} labelledBy={headingId} maxWidthClassName="max-w-3xl">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        {displayImage && (
          <img
            src={displayImage}
            alt={product.name}
            className="max-h-[34vh] w-full rounded-xl object-contain sm:max-h-[70vh] sm:w-2/5 sm:flex-shrink-0"
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <h2 id={headingId} className="font-display text-xl font-bold text-brand-brown-dark">
            {product.name}
          </h2>
          <p className="mt-1 text-sm text-brand-brown">
            {product.type === "doce" ? "Doce" : "Salgado"} · {product.weightGrams}g
          </p>

          <p className="mt-3 text-brand-brown-dark/90">
            {product.description ?? "Descrição em breve."}
          </p>

          <div className="mt-4 flex items-end justify-between border-t border-brand-brown/10 pt-3">
            <div>
              <p className="text-xs text-brand-brown/70">Unidade</p>
              <p className="font-semibold text-brand-brown-dark">
                {formatPrice(product.unitPrice)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-brand-brown/70">Caixa ({product.boxQuantity}un)</p>
              <p className="font-semibold text-brand-gold">{formatPrice(product.boxPrice)}</p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
