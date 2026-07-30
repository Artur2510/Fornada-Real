import { useContext } from "react";
import { OrderContext } from "../context/orderContextValue";

export function useOrderContext() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrderContext deve ser usado dentro de um OrderProvider");
  }
  return context;
}
