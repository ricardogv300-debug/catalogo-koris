import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter-tight';
import './print.css';
import { FREE_SHIPPING, STORE, fmt } from '../config';
import { PRODUCTS } from '../data/products';
import { productMessage, waLink } from '../lib/whatsapp';
import { WhatsIcon, InstaIcon } from '../lib/icons';

// Página que se convierte en PDF (A4). npm run pdf la imprime a public/catalogo-koris.pdf
const BASE = import.meta.env.BASE_URL;
const pimg = (n: string) => `${BASE}img/print/${n}.jpg`;
const site = new URLSearchParams(location.search).get('url') || STORE.siteUrl;
const siteShort = site.replace(/^https?:\/\//, '').replace(/\/$/, '');

function Print() {
  return (
    <>
      <section className="pg cover">
        <span className="sun" />
        <img className="tower" src={`${BASE}img/torre.webp`} alt="" />
        <div className="cover-text">
          <img className="logo" src={`${BASE}img/logo.webp`} alt="Koris, galletas de maíz" />
          <p className="kicker">Galletas de maíz</p>
          <h1>Catálogo</h1>
          <p className="lead">{STORE.tagline}</p>
          <ul className="values">
            <li>Hechas con maíz</li>
            <li>Libre de gluten</li>
            <li>Para compartir</li>
          </ul>
        </div>
        <div className="how">
          <b>¿Cómo pedir?</b>
          <span>
            Toca <strong>Pedir</strong> en cualquier caja y te llevamos a WhatsApp.
          </span>
          <span>La entrega la acordamos contigo por WhatsApp.</span>
          <span className="promo-line">
            <b>Envío gratis</b> desde {FREE_SHIPPING.anyBoxes} cajas de{' '}
            {PRODUCTS.find((p) => p.size === 'chica')?.pieces}, {FREE_SHIPPING.bigBoxes} cajas de{' '}
            {PRODUCTS.find((p) => p.size === 'grande')?.pieces} o {FREE_SHIPPING.anyBoxes} cajas surtidas.
          </span>
        </div>
      </section>

      <section className="pg list">
        <header className="list-head">
          <p className="kicker">Koris</p>
          <h2>Nuestras cajas</h2>
          <p className="list-sub">Dos presentaciones, el mismo sabor de siempre.</p>
        </header>

        <div className="promo">
          <b>Envío gratis</b>
          <span>
            {PRODUCTS.map((p) => `${p.size === 'grande' ? FREE_SHIPPING.bigBoxes : FREE_SHIPPING.anyBoxes} cajas de ${p.pieces}`).join(' · ')} ·{' '}
            {FREE_SHIPPING.anyBoxes} cajas surtidas
          </span>
        </div>

        <div className="items">
          {PRODUCTS.map((p) => (
            <article className="item" key={p.id}>
              <div className="item-img">
                <img src={pimg(p.img)} alt={p.name} />
                <span className="pieces">
                  <b>{p.pieces}</b>pzs
                </span>
              </div>
              <div className="item-body">
                <h3>{p.name}</h3>
                <p className="sub">{p.tagline}</p>
                <p className="desc">{p.description}</p>
                <div className="item-foot">
                  <span className="price">{fmt(p.price)}</span>
                  <a className="pedir" href={waLink(productMessage(p.name, p.price))}>
                    <WhatsIcon size={14} /> Pedir
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="gallery">
          {['macro', 'galletas', 'navidad', 'charola'].map((n) => (
            <img key={n} src={pimg(n)} alt="" />
          ))}
        </div>

        <footer className="contact">
          <div>
            <p className="kicker">Haz tu pedido en línea</p>
            <a className="site" href={site}>
              {siteShort}
            </a>
          </div>
          <div className="contact-links">
            <a href={waLink(`¡Hola ${STORE.name}! 🌽`)}>
              <WhatsIcon size={15} /> {STORE.whatsappPretty}
            </a>
            <a href={`https://instagram.com/${STORE.instagram}`}>
              <InstaIcon size={15} /> @{STORE.instagram}
            </a>
          </div>
        </footer>
      </section>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Print />
  </StrictMode>,
);
