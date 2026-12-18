// Datos de la tienda. Cambia aquí el número de WhatsApp, el link del catálogo o el Instagram.
export const STORE = {
  name: 'Koris',
  fullName: 'Koris · Galletas de Maíz',
  tagline: 'El tradicional sabor del maíz hecho galleta.',
  /** WhatsApp con lada de país, solo dígitos (52 = México). Sacado de la etiqueta de la caja: 33 1850 9566 */
  whatsapp: '523318509566',
  whatsappPretty: '33 1850 9566',
  instagram: 'koris.galletas',
  /** Link público del catálogo (para el PDF). Cámbialo cuando esté publicado. */
  siteUrl: 'https://catalogo-koris.vercel.app',
  currency: 'MXN',
};

/**
 * Promoción de envío gratis. Cambia aquí los números.
 * - anyBoxes: desde cuántas cajas en total (chicas, o chicas y grandes surtidas)
 * - bigBoxes: desde cuántas cajas grandes
 * La entrega ya no se elige en la página: se acuerda con el cliente por WhatsApp.
 */
export const FREE_SHIPPING = { anyBoxes: 5, bigBoxes: 3 };

export const fmt = (n: number) => '$' + n.toLocaleString('es-MX');
