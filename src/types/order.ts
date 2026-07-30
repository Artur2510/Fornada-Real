export type PurchaseMode = "box" | "unit";

export type PaymentMethod =
  | "boleto-a-vista"
  | "boleto-7-dias"
  | "boleto-14-dias"
  | "boleto-7-14-dias"
  | "boleto-14-28-dias"
  | "boleto-28-dias";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  "boleto-a-vista": "Boleto à vista",
  "boleto-7-dias": "Boleto 7 dias",
  "boleto-14-dias": "Boleto 14 dias",
  "boleto-7-14-dias": "Boleto 7-14 dias",
  "boleto-14-28-dias": "Boleto 14-28 dias",
  "boleto-28-dias": "Boleto 28 dias",
};

export interface OrderItem {
  productId: string;
  mode: PurchaseMode;
  quantity: number;
}

export interface OrderLineSummary {
  productId: string;
  productName: string;
  mode: PurchaseMode;
  quantity: number;
  totalUnits: number;
  lineTotal: number;
}
