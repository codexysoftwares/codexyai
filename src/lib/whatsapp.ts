export const WHATSAPP_PHONE = "5531991666106";
export const MONTE_MESSAGE = "Olá! Tenho uma loja de planejados e quero ver o Montê.";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(buildWhatsAppUrl(message), "_blank");
}
