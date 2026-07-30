export type ProductType = "doce" | "salgado";

/**
 * Representa um produto do catálogo.
 * `image` é opcional: quando ausente ou o arquivo não existir, o ProductCard
 * usa o placeholder automático (ver src/components/ProductImage.tsx).
 * `fullImage` é a foto original (sem recorte), exibida no modal de detalhe;
 * quando ausente, o modal cai de volta para `image`.
 */
export interface Product {
  id: string;
  name: string;
  weightGrams: number;
  type: ProductType;
  unitPrice: number;
  boxPrice: number;
  boxQuantity: number;
  image?: string;
  fullImage?: string;
  description?: string;
}
