/**
 * Número de WhatsApp da Fornada Real, no formato internacional sem símbolos
 * (código do país + DDD + número). Edite este valor para trocar o número
 * usado em todo o site (botão flutuante e envio de pedidos).
 */
export const WHATSAPP_NUMBER = "5531996411625";

export function buildWhatsappLink(message: string, phone: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
