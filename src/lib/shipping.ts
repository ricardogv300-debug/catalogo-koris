import { FREE_SHIPPING } from '../config';
import type { CartLine } from './cart';
import { PRODUCTS } from '../data/products';

/** Piezas de la caja grande, para decir "caja de 30" en vez de "caja grande" */
const BIG = PRODUCTS.find((p) => p.size === 'grande')?.pieces ?? 30;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * Envío gratis: desde 5 cajas en total (chicas o surtidas) o desde 3 cajas grandes.
 * Regresa cuánto falta y un texto listo para mostrar.
 */
export function freeShipping(items: Pick<CartLine, 'qty' | 'product'>[]) {
  const { anyBoxes, bigBoxes } = FREE_SHIPPING;
  const boxes = items.reduce((a, i) => a + i.qty, 0);
  const big = items.reduce((a, i) => a + (i.product.size === 'grande' ? i.qty : 0), 0);
  const free = boxes >= anyBoxes || big >= bigBoxes;
  const needAny = Math.max(0, anyBoxes - boxes);
  const needBig = Math.max(0, bigBoxes - big);
  const progress = free ? 1 : Math.max(boxes / anyBoxes, big / bigBoxes);

  let title: string;
  let detail = '';
  if (free) {
    title = '¡Tu pedido ya tiene envío gratis!';
  } else if (boxes === 0) {
    title = `Envío gratis desde ${anyBoxes} cajas`;
    detail = `o desde ${bigBoxes} cajas de ${BIG}`;
  } else if (big > 0 && needBig < needAny) {
    // Ya lleva cajas grandes y con ellas llega más rápido
    title = `Te ${needBig === 1 ? 'falta' : 'faltan'} ${plural(needBig, `caja de ${BIG}`, `cajas de ${BIG}`)} para el envío gratis`;
    detail = `o ${plural(needAny, 'caja', 'cajas')} más, del tamaño que quieras`;
  } else {
    title = `Te ${needAny === 1 ? 'falta' : 'faltan'} ${plural(needAny, 'caja', 'cajas')} para el envío gratis`;
    detail = 'del tamaño que quieras, o surtidas';
  }
  return { free, boxes, big, needAny, needBig, progress, title, detail };
}
