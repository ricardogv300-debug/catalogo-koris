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

/** Puntos de entrega (de ejemplo). Agrega, quita o renombra aquí. */
export const DELIVERY_POINTS = [
  { id: 'plaza-ciudadela', name: 'Plaza Ciudadela' },
  { id: 'plaza-santa-anita', name: 'Plaza Santa Anita' },
  { id: 'zone-real', name: 'Zona Real' },
];

export const fmt = (n: number) => '$' + n.toLocaleString('es-MX');
