import { useRef, useState } from "react";
import type { OrderLineSummary, PaymentMethod } from "../../../types/order";
import { PAYMENT_METHOD_LABELS } from "../../../types/order";
import { formatPrice } from "../../../utils/formatPrice";
import { Button } from "../../../components/Button";

const PAYMENT_METHODS = Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[];

interface OrderSummaryProps {
  lines: OrderLineSummary[];
  totalUnits: number;
  totalPrice: number;
  isQuantityValid: boolean;
  isOrderValid: boolean;
  missingUnits: number;
  minimumTotalUnits: number;
  paymentMethod: PaymentMethod | null;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  needsInvoice: boolean | null;
  onNeedsInvoiceChange: (value: boolean) => void;
  onSubmit: () => void;
}

export function OrderSummary({
  lines,
  totalUnits,
  totalPrice,
  isQuantityValid,
  isOrderValid,
  missingUnits,
  minimumTotalUnits,
  paymentMethod,
  onPaymentMethodChange,
  needsInvoice,
  onNeedsInvoiceChange,
  onSubmit,
}: OrderSummaryProps) {
  const [expanded, setExpanded] = useState(false);
  const warningRef = useRef<HTMLParagraphElement>(null);

  function handleSubmitClick() {
    if (!isOrderValid) {
      setExpanded(true);
      requestAnimationFrame(() =>
        warningRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
      return;
    }
    onSubmit();
  }

  const warningMessage = !isQuantityValid
    ? totalUnits === 0
      ? `Pedido mínimo de ${minimumTotalUnits} unidades (1 caixa fechada).`
      : `O pedido precisa ser múltiplo de ${minimumTotalUnits} unidades (você pode combinar caixas e unidades avulsas de produtos diferentes). Faltam ${missingUnits} unidade(s) para completar a próxima caixa.`
    : paymentMethod === null
      ? "Selecione a forma de pagamento para continuar."
      : needsInvoice === null
        ? "Informe se o pedido precisa ser feito com nota fiscal."
        : null;

  return (
    <aside className="sticky bottom-0 overflow-hidden rounded-t-2xl border border-brand-gold/20 bg-white shadow-lg sm:static sm:rounded-2xl lg:sticky lg:top-24 lg:bottom-auto">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between p-4"
      >
        <span className="font-display text-lg font-semibold text-brand-brown-dark">
          Resumo do Pedido
        </span>
        <span className="flex items-center gap-3">
          <span className="font-display text-xl font-bold text-brand-gold">
            {formatPrice(totalPrice)}
          </span>
          <span
            aria-hidden="true"
            className={`text-brand-brown-dark transition-transform ${expanded ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </span>
      </button>

      {expanded && (
        <div className="max-h-[70vh] overflow-y-auto border-t border-brand-gold/15 p-4 pt-3">
          {lines.length === 0 ? (
            <p className="text-sm text-brand-brown/70">
              Escolha os produtos e quantidades acima para montar seu pedido.
            </p>
          ) : (
            <ul className="space-y-2 text-sm">
              {lines.map((line) => (
                <li key={line.productId} className="flex justify-between gap-2">
                  <span className="text-brand-brown-dark">
                    {line.productName} × {line.quantity}{" "}
                    {line.mode === "box" ? "cx" : "un"}
                  </span>
                  <span className="whitespace-nowrap font-medium text-brand-brown-dark">
                    {formatPrice(line.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-2 text-xs text-brand-brown/60">{totalUnits} unidade(s) no total</p>

          <div className="mt-4 border-t border-brand-gold/15 pt-4">
            <label
              htmlFor="payment-method"
              className="mb-1 block text-sm font-semibold text-brand-brown-dark"
            >
              Forma de pagamento
            </label>
            <select
              id="payment-method"
              value={paymentMethod ?? ""}
              onChange={(e) => onPaymentMethodChange(e.target.value as PaymentMethod)}
              className="h-11 w-full rounded-md border border-brand-gold/30 bg-white px-3 text-sm text-brand-brown-dark"
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {PAYMENT_METHOD_LABELS[method]}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <p className="mb-1 text-sm font-semibold text-brand-brown-dark">
              Pedido precisa de nota fiscal?
            </p>
            <div
              role="radiogroup"
              aria-label="Pedido precisa de nota fiscal?"
              className="flex overflow-hidden rounded-full border border-brand-gold/30 text-sm"
            >
              <button
                type="button"
                role="radio"
                aria-checked={needsInvoice === true}
                onClick={() => onNeedsInvoiceChange(true)}
                className={`min-h-10 flex-1 font-medium transition-colors ${
                  needsInvoice === true
                    ? "bg-brand-black text-brand-gold"
                    : "bg-transparent text-brand-brown hover:bg-brand-gold/10"
                }`}
              >
                Sim
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={needsInvoice === false}
                onClick={() => onNeedsInvoiceChange(false)}
                className={`min-h-10 flex-1 font-medium transition-colors ${
                  needsInvoice === false
                    ? "bg-brand-black text-brand-gold"
                    : "bg-transparent text-brand-brown hover:bg-brand-gold/10"
                }`}
              >
                Não
              </button>
            </div>
          </div>

          {warningMessage && (
            <p
              ref={warningRef}
              role="alert"
              className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-xs font-medium text-red-700"
            >
              {warningMessage}
            </p>
          )}

          <Button
            variant="whatsapp"
            onClick={handleSubmitClick}
            aria-disabled={!isOrderValid}
            className="mt-4 w-full"
          >
            Enviar pedido pelo WhatsApp
          </Button>
        </div>
      )}
    </aside>
  );
}
