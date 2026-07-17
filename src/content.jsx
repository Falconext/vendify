// Iconos (stroke) y datos de contenido de la landing.

const PATHS = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />,
  checkSquare: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 12l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" strokeWidth="1.7" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2.5" />
      <path d="M3 9h18M7 21h10" strokeLinecap="round" />
    </>
  ),
  userPlus: (
    <>
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" strokeLinecap="round" />
    </>
  ),
  sparkle: <path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z" strokeWidth="1.8" strokeLinejoin="round" />,
  cart: (
    <>
      <path d="M3 3h2l2.4 12.4a2 2 0 002 1.6h7.7a2 2 0 002-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="17" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  pos: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2.5" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 12h.01M18 12h.01" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  dollar: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" strokeLinejoin="round" />,
  panel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M8 14h5" strokeLinecap="round" />
    </>
  ),
  layers: <path d="M20.6 8.5L12 3 3.4 8.5 12 14l8.6-5.5zM3.4 8.5V15.5L12 21l8.6-5.5V8.5" strokeWidth="1.9" strokeLinejoin="round" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.7 21a2 2 0 01-3.4 0" strokeLinecap="round" />
    </>
  ),
  doc: (
    <>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinejoin="round" />
      <path d="M14 2v6h6M8 13h8M8 17h6" strokeLinecap="round" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.9-5A9 9 0 1112 21a9 9 0 01-4.5-1.2L3 21z" strokeLinejoin="round" />
      <path d="M8.5 9.5c0 3.5 2.5 6 6 6 .6 0 1-.5 1-1l-1.4-1-1.3.8c-1.2-.5-2-1.3-2.4-2.4l.8-1.3-1-1.4c-.5 0-1 .4-1 1z" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: <path d="M14 4c.5 2.5 2 4 4.5 4.3V11c-1.7 0-3.2-.5-4.5-1.4V15a5.5 5.5 0 11-5.5-5.5c.3 0 .7 0 1 .1v2.6a2.9 2.9 0 101.9 2.7V4H14z" strokeWidth="1.6" strokeLinejoin="round" />,
  tag: (
    <>
      <path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7-7a2 2 0 01-.6-1.4V4a1 1 0 011-1h7.8a2 2 0 011.4.6l7.4 7.4a2 2 0 010 2.8z" strokeLinejoin="round" />
      <circle cx="7.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" strokeLinejoin="round" />,
  shirt: <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" strokeLinejoin="round" />,
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" strokeLinejoin="round" />,
  store: (
    <>
      <path d="M3 9l1.5-5h15L21 9M4 9v11h16V9" strokeLinejoin="round" />
      <path d="M3 9h18M9 20v-6h6v6" strokeLinejoin="round" />
    </>
  ),
  utensils: <path d="M4 3v6a2 2 0 0 0 4 0V3M6 8v13M15 3c-1.6 1.6-1.6 5.4 0 7v11" strokeLinecap="round" strokeLinejoin="round" />,
  pill: (
    <>
      <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7z" strokeLinejoin="round" />
      <path d="M8.5 8.5l7 7" />
    </>
  ),
};

// Rubros: el sistema se adapta a cada negocio. `ready:true` usa una imagen real;
// los demás muestran un placeholder hasta que se agregue la imagen en /public/rubros/.
export const RUBROS = [
  { key: 'ropa', name: 'Ropa', icon: 'shirt', img: '/rubros/ropa.png', ready: false },
  { key: 'ferreteria', name: 'Ferretería', icon: 'wrench', img: '/hero-pos.png', ready: true },
  { key: 'minimarket', name: 'Minimarket', icon: 'store', img: '/rubros/minimarket.png', ready: false },
  { key: 'restaurante', name: 'Restaurante', icon: 'utensils', img: '/rubros/restaurante.png', ready: false },
  { key: 'farmacia', name: 'Farmacia', icon: 'pill', img: '/rubros/farmacia.png', ready: false },
];

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

export const BRANDS = [
  { name: 'TiendaMía', domain: 'app.tiendamia.pe', letter: 'T', c1: '#4F46E5', c2: '#312E81' },
  { name: 'BodegaPro', domain: 'app.bodegapro.pe', letter: 'B', c1: '#0EA5E9', c2: '#0C4A6E' },
  { name: 'NovaVentas', domain: 'app.novaventas.pe', letter: 'N', c1: '#DB2777', c2: '#831843' },
  { name: 'ManglarPOS', domain: 'app.manglar.pe', letter: 'M', c1: '#059669', c2: '#064E3B' },
  { name: 'Tú S.A.C.', domain: 'app.tu-marca.pe', letter: '★', c1: '#F59E0B', c2: '#78350F' },
];

// Planes: costo "partner" (mayorista) que te cuesta la plataforma, y un precio de
// venta sugerido que TÚ puedes editar. La ganancia es el margen (precio − costo).
// Cifras placeholder — ajústalas a tus valores reales.
// Costo "partner" con descuento por volumen: mientras más clientes tengas en el
// plan, menos te cuesta cada uno. `tiers` = [{ min: nº clientes desde, cost: S/ }].
// `market` = precio de referencia al que otras empresas revenden el plan (para dar
// idea de cómo cobrarlo). `price` = precio de venta por defecto del simulador.
export const PLANS = [
  {
    key: 'emprendedor', name: 'Emprendedor', desc: 'Tienda online + boletas', price: 39, market: 39, defaultClients: 35,
    tiers: [{ min: 1, cost: 15 }, { min: 6, cost: 14 }, { min: 16, cost: 13 }, { min: 31, cost: 12 }],
  },
  {
    key: 'negocio', name: 'Negocio', desc: 'Facturas + multi-sede', price: 69, market: 69, defaultClients: 34,
    tiers: [{ min: 1, cost: 30 }, { min: 6, cost: 29 }, { min: 16, cost: 28 }, { min: 31, cost: 27 }],
  },
  {
    key: 'corporativo', name: 'Corporativo', desc: 'Reportes + API + prioridad', price: 99, market: 99, defaultClients: 31,
    tiers: [{ min: 1, cost: 45 }, { min: 6, cost: 44 }, { min: 16, cost: 43 }, { min: 31, cost: 42 }],
  },
];

export const METRICS = [
  { to: 30, suffix: '%', label: 'Ganancia recurrente' },
  { to: 24, suffix: 'h', label: 'Activación' },
  { to: 0, prefix: 'S/', label: 'Inversión inicial' },
  { to: 100, suffix: '%', label: 'Tu marca' },
];

export const FEATURES = [
  { icon: 'checkSquare', title: 'Tu logo y tus colores', desc: 'La plataforma completa adopta tu identidad visual.' },
  { icon: 'globe', title: 'Tu propio dominio', desc: 'tu-marca.pe para ti y para cada uno de tus clientes.' },
  { icon: 'monitor', title: 'Panel de reseller', desc: 'Gestiona todos tus clientes, planes y ganancias desde un solo lugar.' },
];

export const STEPS = [
  { icon: 'userPlus', title: 'Postula como partner', desc: 'Aplica en minutos. Revisamos tu perfil y activamos tu cuenta de reseller.' },
  { icon: 'sparkle', title: 'Configura tu marca', desc: 'Sube tu logo, elige tus colores y tu dominio. Tu plataforma queda lista.' },
  { icon: 'cart', title: 'Lleva tus clientes', desc: 'Ofrece la plataforma a tu cartera. Los activas con un par de clics.' },
  { icon: 'pos', title: 'Cobra cada mes', desc: 'Recibes tu ganancia recurrente por cada cliente activo, mes tras mes.' },
];

export const BENEFITS = [
  { icon: 'dollar', title: 'Ganancia recurrente', desc: 'Te quedas con tu margen cada mes mientras tu cliente siga activo. Ingreso que se acumula.' },
  { icon: 'panel', title: 'Panel de reseller', desc: 'Administra clientes, planes, precios y ganancias desde un tablero pensado para ti.' },
  { icon: 'layers', title: 'Precios mayoristas', desc: 'Compras al costo de partner y defines tu propio margen de reventa. Tú fijas el precio.' },
  { icon: 'checkCircle', title: 'Sin inversión inicial', desc: 'Cero mensualidad para empezar. Solo ganas cuando tus clientes ganan.' },
  { icon: 'bell', title: 'Soporte y capacitación', desc: 'Te formamos para vender y te damos soporte dedicado. Nunca estás solo.' },
  { icon: 'doc', title: 'Facturación SUNAT lista', desc: 'Boleta y factura electrónica homologadas incluidas. Tus clientes cumplen desde el día uno.' },
];

export const TESTIMONIALS = [
  {
    initials: 'MR',
    name: 'Miguel Rojas',
    role: 'Distribuidor · Arequipa',
    quote: 'Tenía la cartera de bodegas pero no la tecnología. Con la marca blanca de Vendify vendo mi propio sistema y ya tengo 40 clientes pagando todos los meses.',
  },
  {
    initials: 'JC',
    name: 'Jimena Castro',
    role: 'Agencia digital · Lima',
    quote: 'Mi agencia ahora ofrece facturación electrónica con nuestra marca. Es el ingreso recurrente que nos faltaba y no tuvimos que programar nada.',
  },
  {
    initials: 'RV',
    name: 'Renzo Vargas',
    role: 'Reseller · Trujillo',
    quote: 'Activar un cliente toma minutos y el soporte responde rápido. Empecé sin invertir un sol y hoy es mi principal fuente de ingresos.',
  },
];

export const FAQS = [
  {
    q: '¿Qué necesito para ser partner?',
    a: 'Principalmente tener clientes o cartera a quién ofrecer la plataforma: emprendedores, agencias, contadores, distribuidores. No necesitas conocimientos técnicos; la parte tecnológica la ponemos nosotros.',
  },
  {
    q: '¿Cuánto cuesta empezar?',
    a: 'Cero inversión inicial. Te unes al programa sin mensualidad y accedes a precios mayoristas. Solo ganas cuando tus clientes se activan.',
  },
  {
    q: '¿Cómo y cuándo cobro mis ganancias?',
    a: 'Te quedas con tu margen (tu precio − el costo partner) por cada cliente activo, mes a mes, mientras siga usando la plataforma. Ves todo en tu panel de reseller y liquidamos de forma periódica.',
  },
  {
    q: '¿Mis clientes verán el nombre "Vendify"?',
    a: 'No. Todo se muestra con tu marca: tu logo, tus colores y tu dominio. Vendify opera de forma invisible detrás de tu marca.',
  },
  {
    q: '¿Yo fijo el precio de venta?',
    a: 'Sí. Compras a precio de partner y defines tu propio margen. Tú decides cuánto cobrar a cada cliente.',
  },
  {
    q: '¿Qué incluye la plataforma para mi cliente?',
    a: 'Tienda online, gestión de inventario y ventas, y facturación electrónica SUNAT (boleta y factura) homologada. Todo listo para operar desde el primer día.',
  },
];
