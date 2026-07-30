import { useState } from "react";
import { products } from "../../data/products";
import type { Product } from "../../types/product";
import { useOrderContext } from "../../hooks/useOrderContext";
import { OrderProductRow } from "./components/OrderProductRow";
import { OrderSummary } from "./components/OrderSummary";
import { ProductDetailModal } from "../catalog/components/ProductDetailModal";
import { buildWhatsappLink } from "../../utils/whatsapp";

export function OrderPage() {
  const {
    state,
    lines,
    totalUnits,
    totalPrice,
    isQuantityValid,
    isOrderValid,
    missingUnits,
    minimumTotalUnits,
    paymentMethod,
    setPaymentMethod,
    needsInvoice,
    setNeedsInvoice,
    setMode,
    setQuantity,
    resetOrder,
    generateWhatsappMessage,
  } = useOrderContext();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  function handleSubmit() {
    if (!isOrderValid) return;
    const message = generateWhatsappMessage();
    window.open(buildWhatsappLink(message), "_blank", "noopener,noreferrer");
    resetOrder();
  }

  return (
    <main>
      <header className="bg-brand-black px-4 py-10 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-brand-gold sm:text-4xl">
          Monte seu Pedido
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-brand-cream/80">
          Escolha caixa fechada ({minimumTotalUnits}un) ou unidades avulsas para cada produto.
          O pedido total precisa ser múltiplo de {minimumTotalUnits} unidades, podendo combinar
          caixas e unidades de produtos diferentes.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="space-y-3">
            {products.map((product) => (
              <OrderProductRow
                key={product.id}
                product={product}
                mode={state[product.id].mode}
                quantity={state[product.id].quantity}
                onModeChange={(mode) => setMode(product.id, mode)}
                onQuantityChange={(quantity) => setQuantity(product.id, quantity)}
                onOpenDetail={setSelectedProduct}
              />
            ))}
          </div>

          <OrderSummary
            lines={lines}
            totalUnits={totalUnits}
            totalPrice={totalPrice}
            isQuantityValid={isQuantityValid}
            isOrderValid={isOrderValid}
            missingUnits={missingUnits}
            minimumTotalUnits={minimumTotalUnits}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            needsInvoice={needsInvoice}
            onNeedsInvoiceChange={setNeedsInvoice}
            onSubmit={handleSubmit}
          />
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </main>
  );
}
