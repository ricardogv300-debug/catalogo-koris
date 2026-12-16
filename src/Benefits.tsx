// Línea del tiempo con los 5 beneficios de Koris. Para cambiar textos, edita BENEFITS.
const INK = '#1a140c';
const Y = '#fcd902';
const G = '#5fb51f';
const GD = '#2e7d12';
const C = '#fde7bc';
const T = '#d9a54a'; // galleta

const s = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

/** 1 · Espiga de trigo tachada */
const SinGluten = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="30" fill="#fff" {...s} />
    <path d="M40 66V22" {...s} />
    {[26, 35, 44].map((y) => (
      <g key={y}>
        <path d={`M40 ${y + 6}c-9 0-12-6-12-11 6 0 12 4 12 11Z`} fill={Y} {...s} strokeWidth={2.5} />
        <path d={`M40 ${y + 6}c9 0 12-6 12-11-6 0-12 4-12 11Z`} fill={Y} {...s} strokeWidth={2.5} />
      </g>
    ))}
    <path d="M40 22c-3-4-2-8 0-11 2 3 3 7 0 11Z" fill={Y} {...s} strokeWidth={2.5} />
    <path d="M19 19l42 42" stroke="#d62828" strokeWidth={6} strokeLinecap="round" />
    <circle cx="40" cy="40" r="30" fill="none" stroke="#d62828" strokeWidth={5} />
  </svg>
);

/** 2 · Hoja natural + frasco tachado */
const SinConservadores = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <path d="M27 24h26v6c5 3 7 7 7 12v20a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V42c0-5 2-9 7-12Z" fill="#fff" {...s} />
    <rect x="25" y="14" width="30" height="10" rx="3" fill={T} {...s} />
    <path d="M20 46h40v8H20z" fill={C} {...s} strokeWidth={2.5} />
    <path d="M28 40l24 22M52 40 28 62" stroke="#d62828" strokeWidth={5} strokeLinecap="round" />
    <path d="M58 10c12 1 16 10 14 20-9 1-17-5-14-20Z" fill={G} {...s} strokeWidth={2.5} />
    <path d="M60 14c4 5 7 10 11 15" {...s} strokeWidth={2} />
  </svg>
);

/** 3 · Cubo de azúcar con flecha hacia abajo */
const BajaAzucar = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <path d="M14 34l20-10 20 10v24L34 68 14 58Z" fill="#fff" {...s} />
    <path d="M14 34l20 10 20-10M34 44v24" {...s} />
    <circle cx="24" cy="50" r="1.8" fill={INK} />
    <circle cx="44" cy="52" r="1.8" fill={INK} />
    <circle cx="34" cy="33" r="1.8" fill={INK} />
    <circle cx="64" cy="40" r="13" fill={Y} {...s} />
    <path d="M64 32v15M58 42l6 6 6-6" {...s} />
    <path d="M10 22l3 3M20 14v4M8 12l3 2" {...s} strokeWidth={2.5} />
  </svg>
);

/** 4 · Rodillo y galleta: hecho a mano */
const Artesanal = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <ellipse cx="40" cy="58" rx="26" ry="9" fill={C} {...s} />
    <circle cx="30" cy="40" r="13" fill={T} {...s} />
    <path d="M24 37l2 2M32 34l1 3M29 45l2-1M36 42l1 1" {...s} strokeWidth={2.2} />
    <g transform="rotate(-28 52 30)">
      <rect x="34" y="24" width="36" height="12" rx="6" fill="#fff" {...s} />
      <path d="M34 30h-8M70 30h8" {...s} strokeWidth={5} />
    </g>
    <path d="M60 52c3-2 6-2 8 0" {...s} strokeWidth={2.2} />
    <path d="M12 50c2-2 5-2 7 0" {...s} strokeWidth={2.2} />
  </svg>
);

/** 5 · Elote con corazón: 100% mexicana */
const Mexicana = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <path d="M40 12c8 0 11 10 11 24s-4 26-11 26-11-12-11-26 3-24 11-24Z" fill={Y} {...s} />
    {[22, 30, 38, 46].map((y) => (
      <path key={y} d={`M31 ${y}h18`} {...s} strokeWidth={2} />
    ))}
    <path d="M36 16v40M44 16v40" {...s} strokeWidth={2} />
    <path d="M40 70c-14 0-22-12-22-28 6 4 12 12 14 22M40 70c14 0 22-12 22-28-6 4-12 12-14 22" fill={G} {...s} />
    <path d="M18 10c-3-4-9-1-7 4l7 7 7-7c2-5-4-8-7-4Z" fill="#d62828" {...s} strokeWidth={2.5} />
  </svg>
);

const BENEFITS = [
  { title: 'Libre de gluten', text: 'Hecha con maíz, para que más personas puedan disfrutarla.', Icon: SinGluten },
  { title: 'Sin conservadores', text: 'Nada de conservadores: solo el sabor de siempre.', Icon: SinConservadores },
  { title: 'Baja en azúcares refinados', text: 'Un antojo más ligero, sin perder lo rico.', Icon: BajaAzucar },
  { title: 'Producto artesanal', text: 'Hecha a mano, con el cuidado de lo casero.', Icon: Artesanal },
  { title: 'Marca 100% mexicana', text: 'Orgullosamente hecha en México.', Icon: Mexicana },
];

export default function Benefits() {
  return (
    <section className="benefits card" aria-labelledby="beneficios-t">
      <div className="block-head">
        <h2 id="beneficios-t">5 razones para elegir Koris</h2>
        <p>Lo que hace especial a cada galleta, paso a paso.</p>
      </div>
      <div className="road">
        {/* Caminito punteado: ondulado en pantalla ancha, recto en celular */}
        <svg className="road-wave" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M100 50C200 50 200 150 300 150S400 50 500 50 600 150 700 150 800 50 900 50"
            fill="none"
            stroke={GD}
            strokeWidth={3}
            strokeDasharray="2 10"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol>
          {BENEFITS.map(({ title, text, Icon }, i) => (
            <li key={title} className={i % 2 ? 'low' : 'high'}>
              <div className="stop">
                <Icon />
                <span className="num">{i + 1}</span>
              </div>
              <div className="stop-text">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
