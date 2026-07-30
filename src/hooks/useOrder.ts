import { useCallback, useMemo, useState } from "react";
import { products } from "../data/products";
import type { PurchaseMode, OrderLineSummary, PaymentMethod } from "../types/order";
import { PAYMENT_METHOD_LABELS } from "../types/order";
import { formatPrice } from "../utils/formatPrice";

const MINIMUM_TOTAL_UNITS = 60;

interface ItemState {
  mode: PurchaseMode;
  quantity: number;
}

type OrderState = Record<string, ItemState>;

function createEmptyState(): OrderState {
  return Object.fromEntries(
    products.map((product) => [product.id, { mode: "box" as PurchaseMode, quantity: 0 }]),
  );
}

export function useOrder() {
  const [state, setState] = useState<OrderState>(createEmptyState);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [needsInvoice, setNeedsInvoice] = useState<boolean | null>(null);

  const setMode = useCallback((productId: string, mode: PurchaseMode) => {
    setState((prev) => ({ ...prev, [productId]: { ...prev[productId], mode } }));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setState((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], quantity: Math.max(0, quantity) },
    }));
  }, []);

  const lines = useMemo<OrderLineSummary[]>(() => {
    return products
      .map((product) => {
        const item = state[product.id];
        if (!item || item.quantity <= 0) return null;

        const totalUnits =
          item.mode === "box" ? item.quantity * product.boxQuantity : item.quantity;
        const lineTotal =
          item.mode === "box" ? item.quantity * product.boxPrice : item.quantity * product.unitPrice;

        const summary: OrderLineSummary = {
          productId: product.id,
          productName: product.name,
          mode: item.mode,
          quantity: item.quantity,
          totalUnits,
          lineTotal,
        };
        return summary;
      })
      .filter((line): line is OrderLineSummary => line !== null);
  }, [state]);

  const totalUnits = useMemo(
    () => lines.reduce((sum, line) => sum + line.totalUnits, 0),
    [lines],
  );

  const totalPrice = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotal, 0),
    [lines],
  );

  // O pedido total precisa ser múltiplo de 60 (podendo combinar caixas e
  // unidades avulsas entre produtos diferentes), pois a distribuidora só
  // fecha remessas em múltiplos de caixa fechada.
  const remainderUnits = totalUnits % MINIMUM_TOTAL_UNITS;
  const missingUnits = totalUnits === 0 ? MINIMUM_TOTAL_UNITS : (MINIMUM_TOTAL_UNITS - remainderUnits) % MINIMUM_TOTAL_UNITS;
  const isQuantityValid = totalUnits > 0 && remainderUnits === 0;
  const isPaymentValid = paymentMethod !== null && needsInvoice !== null;
  const isOrderValid = isQuantityValid && isPaymentValid;

  const resetOrder = useCallback(() => {
    setState(createEmptyState());
    setPaymentMethod(null);
    setNeedsInvoice(null);
  }, []);

  const generateWhatsappMessage = useCallback(() => {
    const itemLines = lines.map((line) => {
      const modeLabel = line.mode === "box" ? "caixa(s) de 60un" : "unidade(s)";
      return `• ${line.productName} — ${line.quantity} ${modeLabel} (${formatPrice(line.lineTotal)})`;
    });

    return [
      "Olá! Gostaria de fazer o seguinte pedido na Fornada Real:",
      "",
      ...itemLines,
      "",
      `Total: ${totalUnits} unidades — ${formatPrice(totalPrice)}`,
      "",
      `Forma de pagamento: ${paymentMethod ? PAYMENT_METHOD_LABELS[paymentMethod] : "-"}`,
      `Precisa de nota fiscal: ${needsInvoice ? "Sim" : "Não"}`,
    ].join("\n");
  }, [lines, totalUnits, totalPrice, paymentMethod, needsInvoice]);

  return {
    state,
    lines,
    totalUnits,
    totalPrice,
    isQuantityValid,
    isPaymentValid,
    isOrderValid,
    missingUnits,
    minimumTotalUnits: MINIMUM_TOTAL_UNITS,
    paymentMethod,
    setPaymentMethod,
    needsInvoice,
    setNeedsInvoice,
    setMode,
    setQuantity,
    resetOrder,
    generateWhatsappMessage,
  };
}
