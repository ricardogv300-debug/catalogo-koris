import { STORE, fmt } from '../config';
import type { CartLine } from './cart';
import { freeShipping } from './shipping';

/** Texto del pedido que le llega a Koris */
export function orderMessage(name: string, items: CartLine[], note = ''): string {
  const total = items.reduce((a, i) => a + i.subtotal, 0);
  const ship = freeShipping(items);
  const lines = items.map((i) => `• ${i.qty} x ${i.product.name} — ${fmt(i.product.price)} c/u = *${fmt(i.subtotal)}*`);
  return [
    `¡Hola ${STORE.name}! 🌽`,
    `Soy *${name.trim()}* y quiero hacer este pedido:`,
    '',
    ...lines,
    '',
    `*Total: ${fmt(total)} ${STORE.currency}*`,
    ...(ship.free
      ? ['🚚 *Envío gratis* (promoción)', '📍 Entrega: la acordamos por aquí']
      : ['🚚 Envío y entrega: los acordamos por aquí']),
    ...(note.trim() ? ['', `Nota: ${note.trim()}`] : []),
  ].join('\n');
}

/** Para el PDF: pedir una sola presentación */
export const productMessage = (productName: string, price: number) =>
  `¡Hola ${STORE.name}! 🌽 Me interesa: *${productName}* — ${fmt(price)}`;

// api.whatsapp.com directo: wa.me redirige y en ese paso puede romper los emojis
export const waLink = (text: string, phone = STORE.whatsapp) =>
  `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;

/** Abre WhatsApp (en el celular abre la app). Llamar directo desde el clic. */
export function openWhatsApp(url: string) {
  const w = window.open(url, '_blank', 'noopener');
  if (!w) window.location.href = url;
}
