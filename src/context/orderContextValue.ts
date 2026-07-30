import { createContext } from "react";
import type { useOrder } from "../hooks/useOrder";

export type OrderContextValue = ReturnType<typeof useOrder>;

export const OrderContext = createContext<OrderContextValue | null>(null);
