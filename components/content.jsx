'use client';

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
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.6" />
      <path d="M3 10.5h18" strokeLinecap="round" />
      <circle cx="16.8" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 100 18c1.1 0 1.9-.9 1.9-2 0-.5-.2-.9-.5-1.2-.3-.3-.4-.7-.4-1 0-1 .8-1.8 1.8-1.8H16a5 5 0 005-5c0-3.9-4-7-9-7z" strokeLinejoin="round" />
      <circle cx="7.6" cy="12.2" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="10.4" cy="8.2" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8.6" r="1.05" fill="currentColor" stroke="none" />
    </>
  ),
};

// Industries the platform adapts to. `ready:true` uses a real screenshot;
// the rest show a placeholder until an image is added under /public/rubros/.
// Display names are localized in i18n (t.rubros.names[key]).
export const RUBROS = [
  { key: 'retail', icon: 'shirt', img: '/rubros/retail.png', ready: false },
  { key: 'trades', icon: 'wrench', img: '/hero-pos.png', ready: true },
  { key: 'grocery', icon: 'store', img: '/rubros/grocery.png', ready: true },
  { key: 'restaurant', icon: 'utensils', img: '/rubros/restaurant.png', ready: false },
  { key: 'healthcare', icon: 'pill', img: '/rubros/healthcare.png', ready: false },
];

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

// Marcas blancas del programa. "Los Andes POS" es un reseller real del sistema
// falconext-resellers (colores tomados de su configuración white-label); el resto
// son placeholders peruanos hasta sumar más clientes en producción.
export const BRANDS = [
  { name: 'Los Andes POS', domain: 'losandespos.pe', letter: 'L', c1: '#0EA5E9', c2: '#0369A1' },
  { name: 'ContaSur POS', domain: 'app.contasur.pe', letter: 'C', c1: '#4F46E5', c2: '#312E81' },
  { name: 'Factura Ya', domain: 'app.facturaya.pe', letter: 'F', c1: '#DB2777', c2: '#831843' },
  { name: 'Nube Fiscal', domain: 'app.nubefiscal.pe', letter: 'N', c1: '#059669', c2: '#064E3B' },
  { name: 'Andes Billing', domain: 'app.andesbilling.pe', letter: 'A', c1: '#7C3AED', c2: '#4C1D95' },
  { name: 'Tu Marca', domain: 'app.tumarca.pe', letter: '★', c1: '#F59E0B', c2: '#78350F' },
];

// Planes: costo "partner" (mayorista) que te cuesta la plataforma, y un precio de
// venta sugerido que TÚ puedes editar. La ganancia es el margen (precio − costo).
// Cifras placeholder — ajústalas a tus valores reales.
// Costo "partner" con descuento por volumen: mientras más clientes tengas en el
// plan, menos te cuesta cada uno. `tiers` = [{ min: nº clientes desde, cost: S/ }].
// `market` = precio de referencia al que otras empresas revenden el plan (para dar
// idea de cómo cobrarlo). `price` = precio de venta por defecto del simulador.
// Plan pricing (USD). Names/descriptions are localized in i18n (t.sim.plans[key]).
// `tiers` = partner cost with volume discounts; `market` = reference resale price.
export const PLANS = [
  {
    key: 'starter', price: 39, market: 39, defaultClients: 35,
    tiers: [{ min: 1, cost: 15 }, { min: 6, cost: 14 }, { min: 16, cost: 13 }, { min: 31, cost: 12 }],
  },
  {
    key: 'business', price: 69, market: 69, defaultClients: 34,
    tiers: [{ min: 1, cost: 30 }, { min: 6, cost: 29 }, { min: 16, cost: 28 }, { min: 31, cost: 27 }],
  },
  {
    key: 'enterprise', price: 99, market: 99, defaultClients: 31,
    tiers: [{ min: 1, cost: 45 }, { min: 6, cost: 44 }, { min: 16, cost: 43 }, { min: 31, cost: 42 }],
  },
];

// Numeric targets; labels are localized in i18n (t.metrics[key]).
export const METRICS = [
  { key: 'margin', to: 30, suffix: '%' },
  { key: 'golive', to: 24, suffix: 'h' },
  { key: 'upfront', to: 0, prefix: '$' },
  { key: 'brand', to: 100, suffix: '%' },
];

// Panel del distribuidor (reseller). Capturas REALES del panel white-label
// "Los Andes POS" del sistema falconext-resellers, en /public/panel/. El orden y
// las claves coinciden con la navegación real del panel (ResellerLayout).
// Textos (label/title/desc) se localizan en i18n (t.panel.sections[key]).
export const PANEL_SECTIONS = [
  { key: 'dashboard', icon: 'panel', img: '/panel/dashboard.png' },
  { key: 'clientes', icon: 'userPlus', img: '/panel/clientes.png' },
  { key: 'ganancias', icon: 'dollar', img: '/panel/ganancias.png' },
  { key: 'recargas', icon: 'wallet', img: '/panel/recargas.png' },
  { key: 'estado', icon: 'doc', img: '/panel/estado-cuenta.png' },
  { key: 'marca', icon: 'palette', img: '/panel/marca.png' },
];

// Icon keys only; titles/descriptions are localized in i18n.
export const FEATURE_ICONS = ['checkSquare', 'globe', 'monitor'];
export const STEP_ICONS = ['userPlus', 'sparkle', 'cart', 'pos'];
export const BENEFIT_ICONS = ['dollar', 'panel', 'layers', 'checkCircle', 'bell', 'doc'];
