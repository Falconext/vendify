'use client';

// ============================================================================
// i18n — bilingual content (English default, Spanish available).
// Structural / numeric data lives in content.jsx; every user-facing string
// lives here so the whole site can switch language from a single toggle.
// ============================================================================
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'vendify-lang';

// ---- English (default) -----------------------------------------------------
const en = {
  meta: { locale: 'en-US', cur: 'S/ ', perMonth: '/mo', perYear: '/yr' },
  lang: { label: 'Language', en: 'EN', es: 'ES', switchTo: 'Cambiar a Español' },

  nav: {
    whitelabel: 'White-label',
    panel: 'The panel',
    how: 'How it works',
    earnings: 'Earnings',
    faq: 'FAQ',
    cta: 'Become a Partner',
    home: 'Vendify home',
  },

  hero: {
    eyebrow: 'Partner Program · Vendify',
    line1: 'Your brand up front.',
    line2grad: 'Recurring revenue',
    line2rest: ' every month.',
    lede: 'Resell Vendify’s online invoicing and billing platform as if it were your own. You bring the brand and the clients; we bring the technology. And you keep a ',
    ledeStrong: 'recurring margin',
    ledeEnd: ' on every business you activate.',
    ctaPrimary: 'Start earning',
    ctaSecondary: 'See how it works',
    proof: 'businesses already billing under a Vendify white-label brand',
  },

  showcase: {
    tag: 'Your distributor panel',
    url: 'app.yourbrand.com/reseller',
    imgAlt: 'Vendify distributor panel carrying the reseller’s own brand',
    capPre: 'The exact panel you’ll use,',
    capStrong: 'under your brand.',
    capPost: 'Manage clients, earnings and payouts from one place.',
  },

  brands: { title: 'Powering white-label billing for teams like' },

  metrics: {
    margin: 'Recurring margin',
    golive: 'Go-live time',
    upfront: 'Upfront cost',
    brand: 'Your brand',
  },

  wl: {
    eyebrow: 'What white-label means',
    h2a: 'Your brand up front.',
    h2b: 'Vendify, invisible.',
    p1: 'White-label means you sell our platform under your own identity. Your logo, your colors, your domain and your own dashboard to manage every client. We never show up.',
    p2pre: 'White-label costs ',
    p2fee: 'from S/ 50 / month',
    p2mid: '. Prefer to skip it? You can also resell ',
    p2strong: 'with no white-label, at no cost',
    p2end: ', under the Vendify brand.',
    features: [
      { title: 'Your logo and colors', desc: 'The entire platform adopts your visual identity.' },
      { title: 'Your own domain', desc: 'yourbrand.com for you and for each of your clients.' },
      { title: 'Reseller dashboard', desc: 'Manage every client, plan and payout from one place.' },
    ],
    layerTopKicker: 'LAYER 1 — YOURS',
    layerTopText: 'Your brand · Your domain · Your clients',
    layerBottomKicker: 'LAYER 2 — OURS (INVISIBLE)',
    layerBottomText: 'Vendify engine · Compliant e-invoicing · Payments · Servers · Updates',
  },

  panel: {
    eyebrow: 'Your distributor panel',
    h2: 'The control room of your business',
    p: 'Every client you activate, every dollar you make and your white-label brand — all from a panel built for you. This is exactly what you see as a Vendify distributor.',
    url: 'app.yourbrand.com/reseller',
    sections: {
      dashboard: {
        label: 'Dashboard',
        title: 'Your business at a glance',
        desc: 'Monthly margin, recurring revenue (MRR), active clients and balance — plus a simulator that projects how much you earn on each plan.',
      },
      clientes: {
        label: 'My Clients',
        title: 'Your whole book in one place',
        desc: 'Register and manage the businesses under your distribution: plan, white-label brand, renewal dates, status and cost per client.',
      },
      ganancias: {
        label: 'Earnings',
        title: 'What you earn and what you project',
        desc: 'Margin per client, revenue breakdown, top clients and next-month projection. Export whenever you need it.',
      },
      recargas: {
        label: 'Top-ups',
        title: 'Stay on top of your balance',
        desc: 'Available balance, monthly usage and how long it lasts. Top up and renew your clients with zero friction.',
      },
      estado: {
        label: 'Statement',
        title: 'Every movement, crystal clear',
        desc: 'Top-ups, activations and renewals with filters by period, type and status. Export to CSV for your bookkeeping.',
      },
      marca: {
        label: 'My Brand',
        title: 'Your white-label, your domain',
        desc: 'Set your name, subdomain, logos and colors. Your clients sign in to a platform that is 100% yours.',
      },
    },
  },

  rubros: {
    eyebrow: 'Built for every business',
    h2: 'One platform that adapts to any industry',
    p: 'Retail, field services, grocery, restaurants, healthcare and more. The layout and features adjust to each business — all under your brand.',
    names: {
      retail: 'Retail',
      trades: 'Field Services',
      grocery: 'Grocery',
      restaurant: 'Restaurants',
      healthcare: 'Healthcare',
    },
    urlSuffix: 'app.yourbrand.com',
    imgAlt: (name) => `Dashboard for ${name} under your brand`,
    soon: 'Sample view — coming soon',
  },

  how: {
    eyebrow: 'How it works',
    h2: 'From your client book to recurring revenue in 4 steps',
    p: 'No development, no servers, no headaches. You sell, we operate.',
    steps: [
      { title: 'Apply as a partner', desc: 'Apply in minutes. We review your profile and activate your reseller account.' },
      { title: 'Brand it as yours', desc: 'Upload your logo, pick your colors and domain. Your platform is ready to go.' },
      { title: 'Onboard your clients', desc: 'Offer the platform to your book of business. Activate them in a couple of clicks.' },
      { title: 'Get paid every month', desc: 'Collect your recurring margin for every active client, month after month.' },
    ],
  },

  benefits: {
    eyebrow: 'Program benefits',
    h2: 'Everything is ready so you only have to sell',
    items: [
      { title: 'Recurring revenue', desc: 'Keep your margin every month for as long as your client stays active. Income that compounds.' },
      { title: 'Reseller dashboard', desc: 'Manage clients, plans, pricing and payouts from a console built for you.' },
      { title: 'Wholesale pricing', desc: 'Buy at partner cost and set your own resale margin. You name the price.' },
      { title: 'No upfront cost', desc: 'Zero fee to start. You only earn when your clients do.' },
      { title: 'Support and training', desc: 'We train you to sell and back you with dedicated support. You’re never on your own.' },
      { title: 'Compliant invoicing built in', desc: 'Sales-tax-ready invoicing, ACH and card payments included. Your clients stay compliant from day one.' },
    ],
  },

  sim: {
    eyebrow: 'How much can you earn?',
    h2: 'Your margin = your price − the plan cost',
    p1: 'Every plan has a ',
    pStrong1: 'partner cost',
    p2: '. You set whatever price you want and keep the margin — per client and ',
    pStrong2: 'every single month',
    p3: '. Adjust it live:',
    modeLabel: 'Resale mode',
    modeOnA: 'With white-label',
    modeOnB: 'your brand · from +S/ 50/mo',
    modeOffA: 'Without white-label',
    modeOffB: 'Vendify brand · free',
    plans: {
      starter: { name: 'Starter', desc: 'Online store + invoices' },
      business: { name: 'Business', desc: 'Billing + multi-location' },
      enterprise: { name: 'Enterprise', desc: 'Reports + API + priority' },
    },
    volumeLabel: 'Partner cost by volume',
    costNowPre: 'With ',
    costNowMid: ' clients it costs you ',
    costNowEnd: ' each',
    yourPrice: 'Your resale price',
    marketPre: 'Others sell it for ',
    marketPost: '/mo',
    marginNeg: 'Raise your price: margin ',
    margin: 'Margin ',
    marginPer: ' per client',
    clientsLabel: 'Clients on this plan',
    earnPre: 'You earn ',
    totalCap: 'Your recurring margin',
    yearPre: '≈ ',
    yearPost: ' a year, and growing',
    breakdown: (gross, fee) => `Margin ${gross} − white-label ${fee}/mo`,
    explain1pre: 'You buy each plan at ',
    explain1a: 'partner price',
    explain1mid: ' and resell it at the price ',
    explain1b: 'you decide',
    explain1end: '. Your margin is your price minus cost, per client, repeating every month. And the more clients you have, the less each plan costs you — your margin grows on its own.',
    explain2pre: 'White-label (your logo, colors, domain) scales with your clients: ',
    explain2fee: 'S/ 50/mo up to 20 clients, S/ 70/mo from 21 to 99, and S/ 100/mo from 100+',
    explain2end: '. If you prefer, you can also resell with no white-label at no cost — under the Vendify brand.',
    livePre: 'Right now: ',
    liveClients: (n) => `${n} clients`,
    liveMid: (plans, wl) => ` across ${plans} plans ${wl ? 'with' : 'without'} white-label → `,
    note: '* Costs and prices are editable placeholders. Adjust them to your real plans and pricing.',
  },

  testimonials: {
    eyebrow: 'Partners like you',
    h2: 'Already earning under their own brand',
    items: [
      { initials: 'MR', name: 'Michael Reed', role: 'Reseller · Austin, TX', quote: 'I had the client base but not the technology. With Vendify’s white-label I sell my own billing system and already have 40 clients paying every month.' },
      { initials: 'JC', name: 'Jenna Carter', role: 'Agency owner · Miami, FL', quote: 'My agency now offers invoicing under our own brand. It’s the recurring revenue we were missing, and we didn’t have to build a thing.' },
      { initials: 'RV', name: 'Ryan Vance', role: 'Bookkeeper · Denver, CO', quote: 'Activating a client takes minutes and support responds fast. I started with zero upfront and it’s now my main source of income.' },
    ],
  },

  faq: {
    eyebrow: 'Frequently asked',
    h2: 'What every partner wants to know',
    items: [
      { q: 'What do I need to become a partner?', a: 'Mainly a book of clients to offer the platform to: small businesses, agencies, accountants, resellers. You don’t need technical skills — we handle the technology.' },
      { q: 'How much does it cost to start?', a: 'Zero upfront. You join the program with no monthly fee and get wholesale pricing. You only earn when your clients activate.' },
      { q: 'How and when do I get paid?', a: 'You keep your margin (your price − the partner cost) for every active client, month after month, for as long as they use the platform. You see it all in your reseller dashboard and we settle on a regular schedule.' },
      { q: 'Will my clients see the name “Vendify”?', a: 'No. Everything shows your brand: your logo, your colors and your domain. Vendify runs invisibly behind your brand.' },
      { q: 'Do I set the resale price?', a: 'Yes. You buy at partner price and set your own margin. You decide how much to charge each client.' },
      { q: 'What does the platform include for my client?', a: 'An online store, inventory and sales management, and compliant invoicing with ACH and card payments. Everything ready to run from day one.' },
    ],
  },

  cta: {
    h2: 'Turn your client book into recurring revenue',
    p: 'Apply to the Vendify partner program. We reach out, activate your brand and you start earning. No risk, no upfront cost.',
    name: 'Full name',
    namePh: 'Your name',
    email: 'Email',
    emailPh: 'you@email.com',
    phone: 'Phone',
    phonePh: '+1 (555) 000-0000',
    clients: 'How many clients do you have?',
    options: ['1 to 5', '6 to 20', '21 to 50', 'More than 50'],
    submit: 'Become a Partner',
    okBig: 'Application received! 🎉',
    okSub: 'We’ll reach out within 24 hours.',
  },

  footer: {
    tagline: 'The online invoicing and billing platform for small businesses — now under your brand.',
    program: 'Program',
    programLinks: [['White-label', '#white-label'], ['How it works', '#how'], ['Earnings', '#earnings'], ['Apply', '#partner']],
    platform: 'Platform',
    platformLinks: [['Online invoicing', '#'], ['Recurring billing', '#'], ['Payments', '#'], ['Reports', '#']],
    contact: 'Contact',
    contactLinks: [['hello@vendify.com', 'mailto:hello@vendify.com'], ['vendify.com', 'https://vendify.com'], ['app.vendify.com', 'https://app.vendify.com']],
    rights: 'All rights reserved.',
    note: 'Online store · Compliant invoicing · Under your brand',
  },
};

// ---- Spanish ---------------------------------------------------------------
const es = {
  // USD amounts keep comma grouping ('en-US') for visual consistency across languages.
  meta: { locale: 'en-US', cur: 'S/ ', perMonth: '/mes', perYear: '/año' },
  lang: { label: 'Idioma', en: 'EN', es: 'ES', switchTo: 'Switch to English' },

  nav: {
    whitelabel: 'Marca blanca',
    panel: 'El panel',
    how: 'Cómo funciona',
    earnings: 'Ganancias',
    faq: 'Preguntas',
    cta: 'Quiero ser Partner',
    home: 'Inicio Vendify',
  },

  hero: {
    eyebrow: 'Programa de Partners · Vendify',
    line1: 'Tu marca al frente.',
    line2grad: 'Ingresos recurrentes',
    line2rest: ' cada mes.',
    lede: 'Revende la plataforma de facturación de Vendify como si fuera tuya. Tú pones la marca y los clientes; nosotros ponemos la tecnología. Y te llevas un ',
    ledeStrong: 'margen recurrente',
    ledeEnd: ' por cada negocio que activas.',
    ctaPrimary: 'Empieza a ganar',
    ctaSecondary: 'Ver cómo funciona',
    proof: 'negocios ya facturan con una marca blanca de Vendify',
  },

  showcase: {
    tag: 'Tu panel de distribuidor',
    url: 'app.tumarca.pe/reseller',
    imgAlt: 'Panel de distribuidor Vendify con la marca propia del reseller',
    capPre: 'El mismo panel que usarás,',
    capStrong: 'con tu marca.',
    capPost: 'Gestiona clientes, ganancias y pagos desde un solo lugar.',
  },

  brands: { title: 'Impulsando facturación de marca blanca para equipos como' },

  metrics: {
    margin: 'Margen recurrente',
    golive: 'Puesta en marcha',
    upfront: 'Inversión inicial',
    brand: 'Tu marca',
  },

  wl: {
    eyebrow: 'Qué es la marca blanca',
    h2a: 'Tu marca al frente.',
    h2b: 'Vendify, invisible.',
    p1: 'Marca blanca significa que vendes nuestra plataforma con tu propia identidad. Tu logo, tus colores, tu dominio y tu propio panel para administrar cada cliente. Nosotros nunca aparecemos.',
    p2pre: 'La marca blanca cuesta ',
    p2fee: 'desde S/ 50 / mes',
    p2mid: '. ¿Prefieres no usarla? También puedes revender ',
    p2strong: 'sin marca blanca, sin costo',
    p2end: ', con la marca Vendify.',
    features: [
      { title: 'Tu logo y tus colores', desc: 'La plataforma completa adopta tu identidad visual.' },
      { title: 'Tu propio dominio', desc: 'tumarca.com para ti y para cada uno de tus clientes.' },
      { title: 'Panel de reseller', desc: 'Gestiona cada cliente, plan y pago desde un solo lugar.' },
    ],
    layerTopKicker: 'CAPA 1 — TUYA',
    layerTopText: 'Tu marca · Tu dominio · Tus clientes',
    layerBottomKicker: 'CAPA 2 — NUESTRA (INVISIBLE)',
    layerBottomText: 'Motor Vendify · Facturación electrónica · Pagos · Servidores · Actualizaciones',
  },

  panel: {
    eyebrow: 'Tu panel de distribuidor',
    h2: 'El centro de control de tu negocio',
    p: 'Cada cliente que activas, cada sol que ganas y tu marca blanca — todo desde un panel hecho para ti. Esto es exactamente lo que ves como distribuidor Vendify.',
    url: 'app.tumarca.pe/reseller',
    sections: {
      dashboard: {
        label: 'Dashboard',
        title: 'Tu negocio de un vistazo',
        desc: 'Ganancia mensual, ingresos recurrentes (MRR), clientes activos y saldo — más un simulador que proyecta cuánto ganas en cada plan.',
      },
      clientes: {
        label: 'Mis Clientes',
        title: 'Toda tu cartera en un solo lugar',
        desc: 'Registra y administra las empresas bajo tu distribución: plan, marca blanca, vencimientos, estado y costo por cliente.',
      },
      ganancias: {
        label: 'Ganancias',
        title: 'Cuánto ganas y cuánto proyectas',
        desc: 'Margen por cliente, composición del ingreso, top clientes y proyección del próximo mes. Exporta cuando lo necesites.',
      },
      recargas: {
        label: 'Recargas',
        title: 'Controla tu saldo',
        desc: 'Saldo disponible, consumo del mes y hasta cuándo te alcanza. Recarga y renueva a tus clientes sin fricción.',
      },
      estado: {
        label: 'Estado de Cuenta',
        title: 'Cada movimiento, claro',
        desc: 'Recargas, activaciones y renovaciones con filtros por periodo, tipo y estado. Exporta a CSV para tu contabilidad.',
      },
      marca: {
        label: 'Mi Marca',
        title: 'Tu marca blanca, tu dominio',
        desc: 'Configura nombre, subdominio, logos y colores. Tus clientes entran a una plataforma que es 100% tuya.',
      },
    },
  },

  rubros: {
    eyebrow: 'Para todo tipo de negocio',
    h2: 'Una plataforma que se adapta a cualquier industria',
    p: 'Retail, servicios, minimarket, restaurantes, salud y más. El diseño y las funciones se ajustan a cada negocio — todo con tu marca.',
    names: {
      retail: 'Retail',
      trades: 'Servicios',
      grocery: 'Minimarket',
      restaurant: 'Restaurantes',
      healthcare: 'Salud',
    },
    urlSuffix: 'app.tumarca.com',
    imgAlt: (name) => `Panel para ${name} con tu marca`,
    soon: 'Vista de ejemplo — próximamente',
  },

  how: {
    eyebrow: 'Cómo funciona',
    h2: 'De tu cartera a ingresos recurrentes en 4 pasos',
    p: 'Sin desarrollo, sin servidores, sin complicaciones. Tú vendes, nosotros operamos.',
    steps: [
      { title: 'Postula como partner', desc: 'Aplica en minutos. Revisamos tu perfil y activamos tu cuenta de reseller.' },
      { title: 'Ponle tu marca', desc: 'Sube tu logo, elige tus colores y tu dominio. Tu plataforma queda lista.' },
      { title: 'Activa tus clientes', desc: 'Ofrece la plataforma a tu cartera. Los activas con un par de clics.' },
      { title: 'Cobra cada mes', desc: 'Recibes tu margen recurrente por cada cliente activo, mes tras mes.' },
    ],
  },

  benefits: {
    eyebrow: 'Beneficios del programa',
    h2: 'Todo listo para que solo te ocupes de vender',
    items: [
      { title: 'Ingresos recurrentes', desc: 'Te quedas con tu margen cada mes mientras tu cliente siga activo. Ingreso que se acumula.' },
      { title: 'Panel de reseller', desc: 'Administra clientes, planes, precios y pagos desde una consola pensada para ti.' },
      { title: 'Precios mayoristas', desc: 'Compras al costo de partner y defines tu propio margen de reventa. Tú fijas el precio.' },
      { title: 'Sin inversión inicial', desc: 'Cero costo para empezar. Solo ganas cuando tus clientes ganan.' },
      { title: 'Soporte y capacitación', desc: 'Te formamos para vender y te damos soporte dedicado. Nunca estás solo.' },
      { title: 'Facturación lista', desc: 'Facturación con impuestos, pagos ACH y con tarjeta incluidos. Tus clientes cumplen desde el día uno.' },
    ],
  },

  sim: {
    eyebrow: '¿Cuánto puedes ganar?',
    h2: 'Tu margen = tu precio − el costo del plan',
    p1: 'Cada plan tiene un ',
    pStrong1: 'costo partner',
    p2: '. Tú le pones el precio que quieras y te quedas con el margen — por cada cliente y ',
    pStrong2: 'todos los meses',
    p3: '. Ajústalo en vivo:',
    modeLabel: 'Modalidad de reventa',
    modeOnA: 'Con marca blanca',
    modeOnB: 'tu marca · desde +S/ 50/mes',
    modeOffA: 'Sin marca blanca',
    modeOffB: 'marca Vendify · gratis',
    plans: {
      starter: { name: 'Starter', desc: 'Tienda online + boletas' },
      business: { name: 'Business', desc: 'Facturas + multi-sede' },
      enterprise: { name: 'Enterprise', desc: 'Reportes + API + prioridad' },
    },
    volumeLabel: 'Costo partner por volumen',
    costNowPre: 'Con ',
    costNowMid: ' clientes te cuesta ',
    costNowEnd: ' c/u',
    yourPrice: 'Tu precio de venta',
    marketPre: 'Otras empresas lo venden a ',
    marketPost: '/mes',
    marginNeg: 'Sube tu precio: margen ',
    margin: 'Margen ',
    marginPer: ' por cliente',
    clientsLabel: 'Clientes en este plan',
    earnPre: 'Ganas ',
    totalCap: 'Tu margen recurrente',
    yearPre: '≈ ',
    yearPost: ' al año, y creciendo',
    breakdown: (gross, fee) => `Margen ${gross} − marca blanca ${fee}/mes`,
    explain1pre: 'Compras cada plan al ',
    explain1a: 'precio partner',
    explain1mid: ' y lo revendes al precio que ',
    explain1b: 'tú decides',
    explain1end: '. Tu margen es tu precio menos el costo, por cada cliente, y se repite cada mes. Y mientras más clientes tengas, menos te cuesta cada plan — tu margen crece solo.',
    explain2pre: 'La marca blanca (tu logo, colores, dominio) cuesta según tus clientes: ',
    explain2fee: 'S/ 50/mes hasta 20 clientes, S/ 70/mes de 21 a 99 y S/ 100/mes desde 100',
    explain2end: '. Si prefieres, también puedes revender sin marca blanca sin costo — con la marca Vendify.',
    livePre: 'Ahora mismo: ',
    liveClients: (n) => `${n} clientes`,
    liveMid: (plans, wl) => ` en ${plans} planes ${wl ? 'con' : 'sin'} marca blanca → `,
    note: '* Costos y precios son placeholders editables. Ajústalos a tus planes y precios reales.',
  },

  testimonials: {
    eyebrow: 'Partners como tú',
    h2: 'Ya están ganando con su propia marca',
    items: [
      { initials: 'MR', name: 'Michael Reed', role: 'Reseller · Austin, TX', quote: 'Tenía la cartera de clientes pero no la tecnología. Con la marca blanca de Vendify vendo mi propio sistema de facturación y ya tengo 40 clientes pagando cada mes.' },
      { initials: 'JC', name: 'Jenna Carter', role: 'Dueña de agencia · Miami, FL', quote: 'Mi agencia ahora ofrece facturación con nuestra propia marca. Es el ingreso recurrente que nos faltaba y no tuvimos que programar nada.' },
      { initials: 'RV', name: 'Ryan Vance', role: 'Contador · Denver, CO', quote: 'Activar un cliente toma minutos y el soporte responde rápido. Empecé sin invertir nada y hoy es mi principal fuente de ingresos.' },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    h2: 'Lo que todo partner quiere saber',
    items: [
      { q: '¿Qué necesito para ser partner?', a: 'Principalmente una cartera de clientes a quién ofrecer la plataforma: pequeños negocios, agencias, contadores, resellers. No necesitas conocimientos técnicos — la tecnología la ponemos nosotros.' },
      { q: '¿Cuánto cuesta empezar?', a: 'Cero inversión inicial. Te unes al programa sin mensualidad y accedes a precios mayoristas. Solo ganas cuando tus clientes se activan.' },
      { q: '¿Cómo y cuándo cobro?', a: 'Te quedas con tu margen (tu precio − el costo partner) por cada cliente activo, mes a mes, mientras siga usando la plataforma. Lo ves todo en tu panel de reseller y liquidamos de forma periódica.' },
      { q: '¿Mis clientes verán el nombre “Vendify”?', a: 'No. Todo se muestra con tu marca: tu logo, tus colores y tu dominio. Vendify opera de forma invisible detrás de tu marca.' },
      { q: '¿Yo fijo el precio de venta?', a: 'Sí. Compras a precio partner y defines tu propio margen. Tú decides cuánto cobrar a cada cliente.' },
      { q: '¿Qué incluye la plataforma para mi cliente?', a: 'Tienda online, gestión de inventario y ventas, y facturación con pagos ACH y con tarjeta. Todo listo para operar desde el primer día.' },
    ],
  },

  cta: {
    h2: 'Convierte tu cartera de clientes en ingresos recurrentes',
    p: 'Postula al programa de partners de Vendify. Te contactamos, activamos tu marca y empiezas a ganar. Sin riesgo, sin inversión.',
    name: 'Nombre completo',
    namePh: 'Tu nombre',
    email: 'Email',
    emailPh: 'tu@email.com',
    phone: 'Teléfono',
    phonePh: '+1 (555) 000-0000',
    clients: '¿Cuántos clientes tienes?',
    options: ['1 a 5', '6 a 20', '21 a 50', 'Más de 50'],
    submit: 'Quiero ser Partner',
    okBig: '¡Postulación recibida! 🎉',
    okSub: 'Te contactaremos en menos de 24 horas.',
  },

  footer: {
    tagline: 'La plataforma de facturación para pequeños negocios — ahora con tu marca.',
    program: 'Programa',
    programLinks: [['Marca blanca', '#white-label'], ['Cómo funciona', '#how'], ['Ganancias', '#earnings'], ['Postular', '#partner']],
    platform: 'Plataforma',
    platformLinks: [['Facturación online', '#'], ['Cobros recurrentes', '#'], ['Pagos', '#'], ['Reportes', '#']],
    contact: 'Contacto',
    contactLinks: [['hello@vendify.com', 'mailto:hello@vendify.com'], ['vendify.com', 'https://vendify.com'], ['app.vendify.com', 'https://app.vendify.com']],
    rights: 'Todos los derechos reservados.',
    note: 'Tienda online · Facturación · Con tu marca',
  },
};

const DICTS = { en, es };

// Spanish is the default language; English stays available via the toggle.
// The site targets the Peruvian (Spanish-speaking) market, so anything that
// isn't clearly English resolves to Spanish.
const DEFAULT_LANG = 'es';

// Resolve the initial language from the visitor's browser/region when they
// haven't chosen one yet. `navigator.language` reflects the user's locale and
// country (e.g. 'es-PE', 'es-MX', 'en-US'): Spanish locales → 'es', everything
// else → 'en'. Runs client-side only (this is a static export, so there is no
// server-side geo detection available).
function detectLang() {
  try {
    const langs =
      (navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language]) || [];
    for (const l of langs) {
      if (!l) continue;
      const base = l.toLowerCase().slice(0, 2);
      if (base === 'es') return 'es';
      if (base === 'en') return 'en';
    }
  } catch (e) { /* ignore */ }
  return DEFAULT_LANG;
}

const LangContext = createContext({ lang: DEFAULT_LANG, t: es, setLang: () => {} });

export function LanguageProvider({ children }) {
  // Server-safe default; the saved preference is restored after mount so the
  // first (server) render and hydration match — no localStorage read up front.
  const [lang, setLang] = useState(DEFAULT_LANG);

  useEffect(() => {
    // Honor an explicit prior choice; otherwise detect from the browser locale.
    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (stored === 'en' || stored === 'es') setLang(stored);
    else setLang(detectLang());
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: DICTS[lang] || es }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
