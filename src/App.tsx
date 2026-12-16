import type React from 'react';
import { useEffect, useState } from 'react';
import { DELIVERY_POINTS, STORE, fmt } from './config';
import { usePersisted } from './lib/storage';
import { PRODUCTS, type Product } from './data/products';
import { useCart } from './lib/cart';
import Benefits from './Benefits';
import { orderMessage, waLink } from './lib/whatsapp';
import {
  ArrowIcon,
  BagIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  InstaIcon,
  MinusIcon,
  PinIcon,
  PlusIcon,
  WhatsIcon,
} from './lib/icons';

const BASE = import.meta.env.BASE_URL;
const PDF = `${BASE}catalogo-koris.pdf`;
const img = (n: string) => `${BASE}img/${n}.webp`;

export default function App() {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [name, setName] = usePersisted('koris-nombre-v1', '');
  const [pointId, setPointId] = usePersisted('koris-entrega-v1', '');
  const point = DELIVERY_POINTS.find((p) => p.id === pointId);
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  // El último pedido antes se guardaba en localStorage; ahora vive solo en la pestaña.
  useEffect(() => {
    try {
      localStorage.removeItem('koris-ultimo-pedido-v1');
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

  const ready = !!name.trim() && !!point && cart.items.length > 0;
  const orderUrl = ready && point ? waLink(orderMessage(name, cart.items, point.name, note)) : undefined;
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
            <b>2</b> Elige dónde recoger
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
        <button className="float" onClick={() => setOpen(true)}>
          <BagIcon /> Ver mi pedido <span className="float-total">{fmt(cart.total)}</span>
          <span className="float-count">{cart.count}</span>
        </button>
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
              <div className="total">
                <span>Total</span>
                <b>
                  {fmt(cart.total)} <small>{STORE.currency}</small>
                </b>
              </div>
              <fieldset className="field">
                <legend>Punto de entrega (obligatorio)</legend>
                <Points value={pointId} onChange={setPointId} name="entrega-pedido" compact />
              </fieldset>
              {tried && cart.items.length === 0 && <p className="err">Agrega al menos una caja a tu pedido.</p>}
              {tried && !point && <p className="err">Elige un punto de entrega.</p>}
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
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ej. paso a recoger el sábado" />
              </label>
              <a className="pill green full big" href={orderUrl ?? '#'} target="_blank" rel="noopener" onClick={send} aria-disabled={!ready}>
                <WhatsIcon /> Realizar pedido
              </a>
              <p className="hint">Se abrirá WhatsApp con tu pedido listo para enviar.</p>
            </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

function Points({ value, onChange, name, compact = false }: { value: string; onChange: (v: string) => void; name: string; compact?: boolean }) {
  return (
    <div className={`points${compact ? ' compact' : ''}`} role="radiogroup">
      {DELIVERY_POINTS.map((p) => (
        <label key={p.id} className={`point${value === p.id ? ' on' : ''}`}>
          <input type="radio" name={name} value={p.id} checked={value === p.id} onChange={() => onChange(p.id)} />
          <span className="pin" aria-hidden="true">
            <PinIcon size={compact ? 16 : 20} />
          </span>
          <span className="point-name">{p.name}</span>
          <span className="check" aria-hidden="true">
            <CheckIcon size={14} />
          </span>
        </label>
      ))}
    </div>
  );
}
