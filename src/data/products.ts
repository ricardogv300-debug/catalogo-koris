// Presentaciones de Koris. Para cambiar precios o agregar otra caja, edita esta lista.
export type Product = {
  id: string;
  name: string;
  pieces: number;
  /** chica o grande: cuenta para la promoción de envío gratis */
  size: 'chica' | 'grande';
  price: number;
  tagline: string;
  description: string;
  img: string;
  badge?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'caja-15',
    name: 'Caja de 15 galletas',
    pieces: 15,
    size: 'chica',
    price: 50,
    tagline: 'Para el antojo de la semana',
    description: 'Galletas de maíz en su caja con tapa, listas para llevar o para compartir con el café.',
    img: 'caja-15',
  },
  {
    id: 'caja-30',
    name: 'Caja de 30 galletas',
    pieces: 30,
    size: 'grande',
    price: 140,
    tagline: 'Para compartir en familia',
    description: 'La caja grande: ideal para reuniones, la oficina o para regalar en estas fiestas.',
    img: 'caja-30',
    badge: 'Más galletas',
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
