import type React from 'react';
import { useEffect, useState } from 'react';
import { FREE_SHIPPING, STORE, fmt } from './config';
import { usePersisted } from './lib/storage';
import { PRODUCTS, type Product } from './data/products';
import { useCart } from './lib/cart';
import Benefits from './Benefits';
import { orderMessage, waLink } from './lib/whatsapp';
import { freeShipping } from './lib/shipping';
import {
  ArrowIcon,
  BagIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  InstaIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
  WhatsIcon,
} from './lib/icons';

const BASE = import.meta.env.BASE_URL;
const PDF = `${BASE}catalogo-koris.pdf`;
const img = (n: string) => `${BASE}img/${n}.webp`;

export default function App() {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [name, setName] = usePersisted('koris-nombre-v1', '');
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  // El último pedido antes se guardaba en localStorage; ahora vive solo en la pestaña.
  // El punto de entrega ya no se usa (la entrega se acuerda por WhatsApp).
  useEffect(() => {
    try {
      localStorage.removeItem('koris-ultimo-pedido-v1');
      localStorage.removeItem('koris-entrega-v1');
    } catch {
      /* modo privado */
    }
  }, []);
  /** Link del último pedido enviado: el carrito se vacía para no mandar el mismo pedido dos veces */
  const [lastOrder, setLastOrder] = usePersisted('koris-ultimo-pedido-v1', '', 'session');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(null), 1400);
    return () => clearTimeout(t);
  }, [justAdded]);

  const add = (p: Product) => {
    cart.add(p.id);
    setJustAdded(p.id);
    setLastOrder('');
  };

  const ship = freeShipping(cart.items);
  const ready = !!name.trim() && cart.items.length > 0;
  const orderUrl = ready ? waLink(orderMessage(name, cart.items, note)) : undefined;
  // Un link normal (no window.open): así abre WhatsApp en cualquier navegador y dentro de otras apps.
  // Si todo está listo, dejamos que el link abra WhatsApp y después vaciamos el carrito.
  const send = (e: React.MouseEvent) => {
    setTried(true);
    if (!ready || !orderUrl) {
      e.preventDefault();
      return;
    }
    setTimeout(() => {
      setLastOrder(orderUrl);
      cart.clear();
      setNote('');
      setTried(false);
    }, 600);
  };
  const newOrder = () => {
    setLastOrder('');
    setOpen(false);
  };

  return (
    <>
      <header className="top">
        <a href="#inicio" className="brand" aria-label="Koris, inicio">
          <img src={img('logo')} alt="" width={44} height={44} />
          <span>Koris</span>
        </a>
        <a className="pill ghost" href={waLink(`¡Hola ${STORE.name}! 🌽 Tengo una pregunta.`)} target="_blank" rel="noopener">
          <WhatsIcon /> Escríbenos
        </a>
      </header>

      <main id="inicio">
        <section className="hero card">
          <div className="hero-text">
            <span className="chip">
              <i /> Galletas de maíz · Libre de gluten
            </span>
            <h1>
              El sabor del maíz, <em>hecho galleta.</em>
            </h1>
            <p>Elige tu caja, revisa tu pedido y envíalo por WhatsApp. Así de fácil.</p>
            <div className="hero-cta">
              <a className="pill dark big" href="#cajas">
                Ver catálogo <ArrowIcon />
              </a>
              <a className="pill ghost big" href={PDF} download>
                <DownloadIcon /> PDF
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="sun" />
            <img src={img('torre')} alt="" />
          </div>
        </section>

        <ol className="steps">
          <li>
            <b>1</b> Elige tu caja
          </li>
          <li>
            <b>2</b> Revisa tu pedido
          </li>
          <li>
            <b>3</b> Envíalo por WhatsApp
          </li>
        </ol>

        <section id="cajas" className="block">
          <div className="block-head">
            <h2>Elige tu caja</h2>
            <p>Dos presentaciones, el mismo sabor de siempre.</p>
          </div>
          <div className="promo card">
            <span className="promo-icon">
              <TruckIcon size={26} />
            </span>
            <div className="promo-text">
              <b>Envío gratis</b>
              <ul>
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    {p.size === 'grande' ? FREE_SHIPPING.bigBoxes : FREE_SHIPPING.anyBoxes} cajas de {p.pieces}
                  </li>
                ))}
                <li>{FREE_SHIPPING.anyBoxes} cajas surtidas</li>
              </ul>
              <p>La entrega la acordamos contigo por WhatsApp.</p>
            </div>
          </div>
          <div className="grid">
            {PRODUCTS.map((p) => {
              const q = cart.qtyOf(p.id);
              const added = justAdded === p.id;
              return (
                <article className="product card" key={p.id}>
                  <div className="product-img">
                    <img src={img(p.img)} alt={p.name} loading="lazy" />
                    {p.badge && <span className="tag">{p.badge}</span>}
                    <span className="pieces">
                      <b>{p.pieces}</b> pzs
                    </span>
                  </div>
                  <div className="product-body">
                    <h3>{p.name}</h3>
                    <p className="sub">{p.tagline}</p>
                    <p className="desc">{p.description}</p>
                    <div className="price">
                      {fmt(p.price)} <small>{STORE.currency}</small>
                    </div>
                    <button className={`pill dark full${added ? ' ok' : ''}`} onClick={() => add(p)}>
                      {added ? (
                        <>
                          <CheckIcon /> Agregado
                        </>
                      ) : (
                        <>
                          <BagIcon /> Agregar
                        </>
                      )}
                    </button>
                    <p className="incart" aria-live="polite">
                      {q > 0 ? (
                        <>
                          {q} en tu pedido ·{' '}
                          <button className="link" onClick={() => setOpen(true)}>
                            Ver
                          </button>
                        </>
                      ) : (
                        ' '
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <Benefits />

        <section className="strip" aria-label="Galería">
          {['macro', 'galletas', 'navidad', 'charola'].map((n) => (
            <img key={n} src={img(n)} alt="" />
          ))}
        </section>

        <footer className="foot card">
          <img src={img('logo')} alt="Koris, galletas de maíz" width={88} height={88} />
          <p className="foot-title">{STORE.tagline}</p>
          <div className="foot-links">
            <a className="pill ghost" href={waLink(`¡Hola ${STORE.name}! 🌽`)} target="_blank" rel="noopener">
              <WhatsIcon /> {STORE.whatsappPretty}
            </a>
            <a className="pill ghost" href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener">
              <InstaIcon /> @{STORE.instagram}
            </a>
          </div>
        </footer>
      </main>

      {cart.count > 0 && !open && (
        <div className="float-wrap">
          <ShipBar ship={ship} compact />
          <button className="float" onClick={() => setOpen(true)}>
            <BagIcon /> Ver mi pedido <span className="float-total">{fmt(cart.total)}</span>
            <span className="float-count">{cart.count}</span>
          </button>
        </div>
      )}

      {open && (
        <div className="backdrop" onClick={() => setOpen(false)}>
          <aside className="drawer" role="dialog" aria-modal="true" aria-label="Tu pedido" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2>Tu pedido</h2>
                <p>
                  {cart.count} {cart.count === 1 ? 'caja' : 'cajas'}
                </p>
              </div>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Cerrar">
                <CloseIcon />
              </button>
            </div>

            <div className="drawer-list">
              {cart.items.length === 0 && lastOrder && (
                <div className="sent">
                  <h3>¡Listo! 🌽</h3>
                  <p>Se abrió WhatsApp con tu pedido. Solo falta tocar Enviar allá.</p>
                  <a className="pill ghost" href={lastOrder} target="_blank" rel="noopener">
                    <WhatsIcon /> Abrir WhatsApp otra vez
                  </a>
                  <button className="link" onClick={newOrder}>
                    Hacer otro pedido
                  </button>
                </div>
              )}
              {cart.items.length === 0 && !lastOrder && <p className="empty">Tu pedido está vacío. Agrega una caja para empezar.</p>}
              {cart.items.map((i) => (
                <div className="line" key={i.pid}>
                  <img src={img(i.product.img)} alt="" />
                  <div className="line-info">
                    <b>{i.product.name}</b>
                    <span>{fmt(i.product.price)} c/u</span>
                    <div className="stepper">
                      <button onClick={() => cart.setQty(i.pid, i.qty - 1)} aria-label="Quitar una">
                        <MinusIcon />
                      </button>
                      <span>{i.qty}</span>
                      <button onClick={() => cart.setQty(i.pid, i.qty + 1)} aria-label="Agregar una">
                        <PlusIcon />
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <b>{fmt(i.subtotal)}</b>
                    <button className="link muted" onClick={() => cart.setQty(i.pid, 0)}>
                      Quitar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {!(cart.items.length === 0 && lastOrder) && (
            <div className="drawer-foot">
              {cart.items.length > 0 && <ShipBar ship={ship} />}
              <div className="total">
                <span>Total</span>
                <b>
                  {fmt(cart.total)} <small>{STORE.currency}</small>
                </b>
              </div>
              {tried && cart.items.length === 0 && <p className="err">Agrega al menos una caja a tu pedido.</p>}
              <label className="field">
                <span>¿A nombre de quién?</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  aria-invalid={tried && !name.trim()}
                />
              </label>
              {tried && !name.trim() && <p className="err">Escribe tu nombre para enviar el pedido.</p>}
              <label className="field">
                <span>Nota (opcional)</span>
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ej. colonia o zona, y qué día te queda" />
              </label>
              <a className="pill green full big" href={orderUrl ?? '#'} target="_blank" rel="noopener" onClick={send} aria-disabled={!ready}>
                <WhatsIcon /> Realizar pedido
              </a>
              <p className="hint">Se abrirá WhatsApp con tu pedido listo para enviar. Ahí acordamos la entrega.</p>
            </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

/** Barrita que se llena según el pedido y dice cuánto falta para el envío gratis */
function ShipBar({ ship, compact = false }: { ship: ReturnType<typeof freeShipping>; compact?: boolean }) {
  const pct = Math.round(ship.progress * 100);
  return (
    <div className={`shipbar${ship.free ? ' done' : ''}${compact ? ' compact' : ''}`} role="status" aria-live="polite">
      <div className="shipbar-text">
        <span className="shipbar-icon">{ship.free ? <CheckIcon size={14} /> : <TruckIcon size={16} />}</span>
        <span>
          <b>{ship.title}</b>
          {ship.detail && !compact && <small>{ship.detail}</small>}
        </span>
      </div>
      <div className="shipbar-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Avance para el envío gratis">
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
