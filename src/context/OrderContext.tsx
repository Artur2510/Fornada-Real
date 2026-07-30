import type { ReactNode } from "react";
import { useOrder } from "../hooks/useOrder";
import { OrderContext } from "./orderContextValue";

/**
 * Mantém o estado do pedido vivo acima das rotas, para que ele não se perca
 * ao navegar entre Home/Catálogo/Pedidos (a instância do hook só é criada
 * uma vez aqui, em vez de a cada montagem da OrderPage). O estado só é
 * perdido em um recarregamento de página real (F5, fechar a aba) — o que é
 * o comportamento desejado, já que o pedido é resetado explicitamente após
 * o envio (ver `resetOrder` em useOrder).
 */
export function OrderProvider({ children }: { children: ReactNode }) {
  const order = useOrder();
  return <OrderContext.Provider value={order}>{children}</OrderContext.Provider>;
}
