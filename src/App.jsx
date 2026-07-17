import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Reveal, MaskLine, CountUp, Magnetic, useAnimatedNumber, EASE, stagger, fadeUp } from './motion.jsx';
import { Icon, RUBROS, PLANS, METRICS, FEATURES, STEPS, BENEFITS, TESTIMONIALS, FAQS } from './content.jsx';

const LOGO = '/svg/vendify.svg';

/* ============ FONDO ATMOSFÉRICO ============ */
function Background() {
  const reduce = useReducedMotion();
  const drift = (a, b) =>
    reduce ? {} : { x: [0, a, 0], y: [0, b, 0] };
  return (
    <div className="bg-field" aria-hidden="true">
      <motion.div className="blob a" animate={drift(60, 50)} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="blob b" animate={drift(-70, 40)} transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="blob c" animate={drift(40, -50)} transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }} />
    </div>
  );
}

/* ============ GLOW QUE SIGUE AL CURSOR (héroe) ============ */
function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    let heroH = 700;
    const hero = document.querySelector('.hero');
    const onMove = (e) => {
      if (hero) heroH = hero.offsetHeight;
      if (e.clientY + window.scrollY < heroH + 120) {
        x.set(e.clientX - 210);
        y.set(e.clientY - 210);
        setOpacity(0.9);
      } else {
        setOpacity(0);
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduce, x, y]);

  if (reduce) return null;
  return <motion.div id="cursor-glow" aria-hidden="true" style={{ x: sx, y: sy, opacity }} transition={{ opacity: { duration: 0.4 } }} />;
}

/* ============ TOGGLE DE TEMA ============ */
function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('vendify-theme', theme); } catch (e) { /* ignore */ }
  }, [theme]);
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );
}

/* ============ NAVBAR ============ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['Marca blanca', '#marca-blanca'],
    ['Cómo funciona', '#como'],
    ['Ganancias', '#ganancias'],
    ['Preguntas', '#faq'],
  ];

  return (
    <motion.header
      className={`nav${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Vendify inicio">
          <img className="logo-mark" src={LOGO} alt="Vendify" />
          Vendify
        </a>
        <nav className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} className="hide-sm" href={href}>{label}</a>
          ))}
          <ThemeToggle />
          <Magnetic href="#partner" className="nav-cta" strength={0.35}>Quiero ser Partner</Magnetic>
        </nav>
      </div>
    </motion.header>
  );
}

/* ============ SHOWCASE DEL HÉROE (screenshot real del POS, fijo) ============ */
function WhiteLabelCard() {
  return (
    <div className="showcase-wrap">
      <div className="showcase">
        <span className="wl-tag">Vista de tu cliente</span>
        <div className="browser">
          <div className="browser-bar">
            <span className="dot r" />
            <span className="dot y" />
            <span className="dot g" />
            <div className="url">app.losandespos.pe</div>
          </div>
          <img src="/hero-pos.png" alt="Panel administrativo POS con la marca del reseller (Los Andes POS)" loading="eager" />
        </div>
      </div>
      <p className="wl-caption">Mismo motor Vendify, <b>marca 100% tuya.</b> Tu cliente ve su marca, nunca la nuestra.</p>
    </div>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-center">
        <div className="hero-copy">
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Programa de Partners · Vendify
          </motion.span>
          <h1>
            <MaskLine onMount delay={0.16}>Tu marca al frente.</MaskLine>
            <MaskLine onMount delay={0.28}><span className="grad">Ingresos que se repiten</span> cada mes.</MaskLine>
          </h1>
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}>
            Revende la plataforma de tienda online y facturación electrónica de Vendify como si fuera tuya.
            Tú pones la marca y los clientes; nosotros ponemos la tecnología. Y te llevas una <b>ganancia recurrente</b> por cada negocio que activas.
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.68, ease: EASE }}>
            <Magnetic href="#partner" className="btn btn-primary">
              Empieza a ganar <Icon name="arrowRight" size={17} />
            </Magnetic>
            <Magnetic href="#como" className="btn btn-ghost" strength={0.2}>Ver cómo funciona</Magnetic>
          </motion.div>
          <motion.div className="proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.85 }}>
            <div className="avatars" aria-hidden="true">
              {['M', 'J', 'R', '+'].map((a) => <span key={a}>{a}</span>)}
            </div>
            <span><b>+320</b> negocios ya facturan con marca blanca de Vendify</span>
          </motion.div>
        </div>

        <motion.div className="hero-media" initial={{ opacity: 0, scale: 0.96, y: 26 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }}>
          <WhiteLabelCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ============ MÉTRICAS ============ */
function Metrics() {
  return (
    <section className="metrics wrap">
      <motion.div className="metrics-grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
        {METRICS.map((m) => (
          <motion.div className="metric" key={m.label} variants={fadeUp}>
            <span className="n"><CountUp to={m.to} prefix={m.prefix || ''} suffix={m.suffix || ''} /></span>
            <span className="l">{m.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ============ MARCA BLANCA ============ */
function WhiteLabelExplain() {
  return (
    <section className="band" id="marca-blanca">
      <div className="wrap wl-explain">
        <Reveal>
          <span className="eyebrow">Qué es la marca blanca</span>
          <h2 style={{ fontSize: 'clamp(28px,4.4vw,46px)', marginTop: 18 }}>Tu marca al frente.<br />Vendify, invisible.</h2>
          <p style={{ color: 'var(--ink-2)', marginTop: 16, maxWidth: 460, fontSize: 17 }}>
            Marca blanca (white-label) significa que vendes nuestra plataforma con tu identidad.
            Tu logo, tus colores, tu dominio y tu propio panel para administrar a tus clientes. Nosotros nunca aparecemos.
          </p>
          <p style={{ color: 'var(--muted)', marginTop: 12, maxWidth: 460, fontSize: 14.5 }}>
            La marca blanca cuesta <b style={{ color: 'var(--ink-2)' }}>S/100 al mes</b>. ¿Prefieres no usarla?
            También puedes revender <b style={{ color: 'var(--ink-2)' }}>sin marca blanca, sin costo</b>, con la marca Vendify.
          </p>
          <motion.div className="feat-list" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {FEATURES.map((f) => (
              <motion.div className="feat" key={f.title} variants={fadeUp} whileHover={{ x: 4 }}>
                <div className="ic"><Icon name={f.icon} size={20} /></div>
                <div><h4>{f.title}</h4><p>{f.desc}</p></div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        <Reveal delay={0.1} aria-hidden="true">
          <div className="layers-box">
            <motion.div className="layer layer-top" whileInView={{ scale: [0.97, 1] }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
              <div className="layer-k">CAPA 1 — TUYA</div>
              <div className="layer-t">Tu marca · Tu dominio · Tus clientes</div>
            </motion.div>
            <div className="layer-arrow"><Icon name="arrowDown" size={20} /></div>
            <div className="layer layer-bottom">
              <div className="layer-k">CAPA 2 — NUESTRA (INVISIBLE)</div>
              <div className="layer-t muted">Motor Vendify · Facturación SUNAT · Tienda · Servidores · Actualizaciones</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ PARA TODOS LOS RUBROS ============ */
function Rubros() {
  const [active, setActive] = useState(1); // Ferretería (imagen real) por defecto
  const r = RUBROS[active];
  return (
    <section className="band" id="rubros">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Para todo tipo de negocio</span>
          <h2>Un sistema que se adapta a tu rubro</h2>
          <p>Ropa, ferretería, minimarket, restaurante, farmacia y más. El diseño y las funciones se ajustan a cada negocio — y todo con tu marca.</p>
        </Reveal>

        <Reveal className="rubros">
          <div className="rubro-tabs" role="tablist" aria-label="Rubros">
            {RUBROS.map((rubro, i) => (
              <button
                key={rubro.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`rubro-tab${i === active ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                <Icon name={rubro.icon} size={18} /> {rubro.name}
              </button>
            ))}
          </div>

          <div className="rubro-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={r.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="browser">
                  <div className="browser-bar">
                    <span className="dot r" />
                    <span className="dot y" />
                    <span className="dot g" />
                    <div className="url">app.tu-marca.pe · {r.name}</div>
                  </div>
                  {r.ready ? (
                    <img src={r.img} alt={`Panel para ${r.name} con tu marca`} loading="lazy" />
                  ) : (
                    <div className="rubro-ph">
                      <div className="rubro-ph-ic"><Icon name={r.icon} size={30} /></div>
                      <b>{r.name}</b>
                      <span>Vista de ejemplo — próximamente</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ CÓMO FUNCIONA ============ */
function HowItWorks() {
  return (
    <section className="band" id="como">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Cómo funciona</span>
          <h2>De tu cartera a ingresos recurrentes en 4 pasos</h2>
          <p>Sin desarrollo, sin servidores, sin complicaciones. Tú vendes, nosotros operamos.</p>
        </Reveal>
        <motion.div className="steps" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          {STEPS.map((s, i) => (
            <motion.div className="step" key={s.title} variants={fadeUp} whileHover={{ y: -6 }}>
              {i < STEPS.length - 1 && <span className="thread" />}
              <div className="num">{String(i + 1).padStart(2, '0')}</div>
              <div className="ic"><Icon name={s.icon} /></div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ BENEFICIOS ============ */
function BenefitCard({ b }) {
  const ref = useRef(null);
  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
  return (
    <motion.div className="bcard" ref={ref} variants={fadeUp} whileHover={{ y: -6 }} onPointerMove={onMove}>
      <div className="ic"><Icon name={b.icon} /></div>
      <h4>{b.title}</h4>
      <p>{b.desc}</p>
    </motion.div>
  );
}

function Benefits() {
  return (
    <section className="band">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Beneficios del programa</span>
          <h2>Todo listo para que solo te ocupes de vender</h2>
        </Reveal>
        <motion.div className="benefits" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {BENEFITS.map((b) => <BenefitCard key={b.title} b={b} />)}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ SIMULADOR (por plan, con descuento por volumen) ============ */
const fmt = (n) => Math.round(n).toLocaleString('es-PE');

// Costo partner vigente según nº de clientes (tier de volumen más alto alcanzado).
function costFor(plan, clients) {
  let tier = plan.tiers[0];
  for (const t of plan.tiers) if (clients >= t.min) tier = t;
  return tier.cost;
}
// Etiqueta de rango de un tier: "1–5", "6–15", "31+".
function tierLabel(tiers, i) {
  const min = tiers[i].min;
  const next = tiers[i + 1];
  return next ? `${min}–${next.min - 1}` : `${min}+`;
}

function Stepper({ value, onChange, min = 0, max = 999 }) {
  const clamp = (n) => Math.max(min, Math.min(max, n));
  return (
    <div className="stepper">
      <button type="button" aria-label="Quitar cliente" onClick={() => onChange(clamp(value - 1))}>−</button>
      <input
        className="stepper-num"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => { const raw = e.target.value; onChange(raw === '' ? 0 : clamp(Number(raw) || 0)); }}
        onFocus={(e) => e.target.select()}
        aria-label="Número de clientes en este plan"
      />
      <button type="button" aria-label="Agregar cliente" onClick={() => onChange(clamp(value + 1))}>+</button>
    </div>
  );
}

function PlanRow({ plan, row, onChange }) {
  const cost = costFor(plan, row.clients);
  const margin = Math.max(0, row.price - cost);
  const earn = useAnimatedNumber(margin * row.clients);
  const negative = row.price > 0 && row.price - cost <= 0;
  return (
    <motion.div className="plan-card" variants={fadeUp}>
      <div className="plan-head">
        <b>{plan.name}</b>
        <span className="plan-desc">{plan.desc}</span>
      </div>

      <div className="plan-field">
        <label>Costo partner por volumen</label>
        <div className="tiers">
          {plan.tiers.map((t, i) => (
            <div key={t.min} className={`tier${t.cost === cost ? ' on' : ''}`}>
              <span className="tr">{tierLabel(plan.tiers, i)}</span>
              <span className="tc">S/ {t.cost}</span>
            </div>
          ))}
        </div>
        <div className="plan-costnow">Con <b>{row.clients}</b> clientes te cuesta <b>S/ {cost}</b> c/u</div>
      </div>

      <div className="plan-field">
        <label htmlFor={`price-${plan.key}`}>Tu precio de venta</label>
        <div className="price-input">
          <span className="cur">S/</span>
          <input
            id={`price-${plan.key}`}
            type="number"
            min="0"
            inputMode="numeric"
            value={row.price}
            onChange={(e) => onChange({ price: Math.max(0, Number(e.target.value) || 0) })}
          />
          <span className="per">/mes</span>
        </div>
        {plan.market ? (
          <div className="plan-ref">
            <Icon name="tag" size={12} /> Otras empresas lo venden a <b>S/ {plan.market}/mes</b>
          </div>
        ) : null}
      </div>

      <div className={`plan-margin${negative ? ' neg' : ''}`}>
        {negative ? 'Sube tu precio: margen ' : 'Margen '}
        <b>S/ {margin}</b> por cliente
      </div>

      <div className="plan-field">
        <label>Clientes en este plan</label>
        <Stepper value={row.clients} onChange={(v) => onChange({ clients: v })} />
      </div>

      <div className="plan-earn">
        Ganas <b>S/ {fmt(earn)}</b><small>/mes</small>
      </div>
    </motion.div>
  );
}

const WHITE_LABEL_FEE = 100; // S/ mensuales por usar marca blanca

function Simulator() {
  const [rows, setRows] = useState(PLANS.map((p) => ({ price: p.price, clients: p.defaultClients })));
  const [whiteLabel, setWhiteLabel] = useState(true);
  const update = (i) => (patch) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  const gross = PLANS.reduce((sum, p, i) => sum + Math.max(0, rows[i].price - costFor(p, rows[i].clients)) * rows[i].clients, 0);
  const fee = whiteLabel ? WHITE_LABEL_FEE : 0;
  const net = gross - fee;
  const totalClients = rows.reduce((s, r) => s + r.clients, 0);
  const nAnim = useAnimatedNumber(net);
  const yAnim = useAnimatedNumber(net * 12);

  return (
    <section className="band" id="ganancias">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">¿Cuánto puedes ganar?</span>
          <h2>Tu ganancia = tu precio − el costo del plan</h2>
          <p>Cada plan tiene un <b>costo partner</b>. Tú le pones el precio que quieras y te quedas con el margen &mdash; por cada cliente y <b>todos los meses</b>. Ajústalo en vivo:</p>
        </Reveal>

        <Reveal className="sim">
          <div className="mode-toggle" role="group" aria-label="Modalidad de reventa">
            <button type="button" className={whiteLabel ? 'on' : ''} onClick={() => setWhiteLabel(true)}>
              Con marca blanca <small>tu marca · +S/{WHITE_LABEL_FEE}/mes</small>
            </button>
            <button type="button" className={!whiteLabel ? 'on' : ''} onClick={() => setWhiteLabel(false)}>
              Sin marca blanca <small>marca Vendify · gratis</small>
            </button>
          </div>

          <motion.div className="sim-plans" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {PLANS.map((p, i) => (
              <PlanRow key={p.key} plan={p} row={rows[i]} onChange={update(i)} />
            ))}
          </motion.div>

          <div className="sim-total">
            <div className="sim-total-fig">
              <div className="cap">Tu ganancia recurrente</div>
              <div className="sim-money">S/ {fmt(nAnim)}<small>/mes</small></div>
              <div className="sim-year">≈ <b>S/ {fmt(yAnim)}</b> al año, y creciendo</div>
              {whiteLabel && (
                <div className="sim-breakdown">Margen S/ {fmt(gross)} − marca blanca S/ {WHITE_LABEL_FEE}/mes</div>
              )}
            </div>
            <div className="sim-explain">
              <p>Compras cada plan al <b>precio partner</b> y lo revendes al precio que <b>tú decides</b>. Tu ganancia es el <b>margen</b> (tu precio − costo) por cada cliente, y se repite cada mes. Y mientras <b>más clientes</b> tengas, <b>menos te cuesta</b> cada plan — tu margen crece solo.</p>
              <p>La <b>marca blanca</b> (tu logo, tus colores, tu dominio) cuesta <b>S/{WHITE_LABEL_FEE}/mes</b> fijos. Si prefieres, también puedes revender <b>sin marca blanca sin costo</b> — con la marca Vendify.</p>
              <p className="sim-live">
                Ahora mismo: <b>{totalClients} clientes</b> en {PLANS.length} planes {whiteLabel ? 'con' : 'sin'} marca blanca → <b>S/ {fmt(net)}/mes</b>
              </p>
            </div>
          </div>

          <p className="sim-note">* Costos y precios son placeholders editables. Ajústalos a los planes y precios reales de tu operación.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ TESTIMONIOS ============ */
function Testimonials() {
  return (
    <section className="band">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Partners como tú</span>
          <h2>Ya están ganando con su propia marca</h2>
        </Reveal>
        <motion.div className="tgrid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {TESTIMONIALS.map((t) => (
            <motion.div className="tcard" key={t.name} variants={fadeUp} whileHover={{ y: -5 }}>
              <div className="stars" aria-label="5 de 5">★★★★★</div>
              <p>&ldquo;{t.quote}&rdquo;</p>
              <div className="who">
                <span className="av">{t.initials}</span>
                <span><span className="nm">{t.name}</span><span className="rl">{t.role}</span></span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="band" id="faq">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2>Lo que todo partner quiere saber</h2>
        </Reveal>
        <Reveal className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`qa${isOpen ? ' open' : ''}`} key={f.q}>
                <button className="qa-summary" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  {f.q}
                  <span className={`plus${isOpen ? ' open' : ''}`} aria-hidden="true">+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="ans">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* ============ CTA FINAL ============ */
function Cta() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ pn: '', pe: '', pw: '', pc: '1-5' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    if (!form.pn.trim() || !form.pe.trim()) return;
    setSent(true);
    // TODO: conectar a tu backend / WhatsApp para recibir la postulación.
  }

  return (
    <section className="band" id="partner" style={{ paddingTop: 'clamp(30px,5vw,60px)' }}>
      <div className="wrap">
        <Reveal className="cta" y={40}>
          <div className="cta-in">
            <div>
              <h2>Convierte tu cartera de clientes en ingresos recurrentes</h2>
              <p>Postula al programa de partners de Vendify. Te contactamos, activamos tu marca y empiezas a ganar. Sin riesgo, sin inversión.</p>
            </div>
            <form className="cta-form" onSubmit={onSubmit} noValidate>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" className="cta-ok show" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                    <div className="big">¡Postulación recibida! 🎉</div>
                    Te contactaremos por WhatsApp en menos de 24 horas.
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="fld"><label htmlFor="pn">Nombre completo</label><input id="pn" type="text" required placeholder="Tu nombre" value={form.pn} onChange={set('pn')} /></div>
                    <div className="two">
                      <div className="fld"><label htmlFor="pe">Email</label><input id="pe" type="email" required placeholder="tu@email.pe" value={form.pe} onChange={set('pe')} /></div>
                      <div className="fld"><label htmlFor="pw">WhatsApp</label><input id="pw" type="tel" placeholder="+51 9..." value={form.pw} onChange={set('pw')} /></div>
                    </div>
                    <div className="fld">
                      <label htmlFor="pc">¿Cuántos clientes tienes?</label>
                      <select id="pc" value={form.pc} onChange={set('pc')}>
                        <option value="1-5">1 a 5</option>
                        <option value="6-20">6 a 20</option>
                        <option value="21-50">21 a 50</option>
                        <option value="50+">Más de 50</option>
                      </select>
                    </div>
                    <motion.button className="cta-submit" type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                      Quiero ser Partner
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  const cols = [
    ['Programa', [['Marca blanca', '#marca-blanca'], ['Cómo funciona', '#como'], ['Ganancias', '#ganancias'], ['Postular', '#partner']]],
    ['Plataforma', [['Tienda online', '#'], ['Facturación SUNAT', '#'], ['Inventario', '#'], ['Reportes', '#']]],
    ['Contacto', [['hola@vendify.pe', 'mailto:hola@vendify.pe'], ['vendify.pe', 'https://vendify.pe'], ['app.vendify.pe', 'https://app.vendify.pe']]],
  ];
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a className="brand" href="#top" aria-label="Vendify">
            <img className="logo-mark" src={LOGO} alt="Vendify" />
            Vendify
          </a>
          <p>La plataforma de tienda online y facturación electrónica para pymes, ahora con tu marca.</p>
        </div>
        <div className="foot-links">
          {cols.map(([title, items]) => (
            <div className="foot-col" key={title}>
              <h5>{title}</h5>
              {items.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} Vendify. Todos los derechos reservados.</span>
        <span className="foot-note">Tienda online · Facturación electrónica SUNAT · Con tu marca</span>
      </div>
    </footer>
  );
}

/* ============ APP ============ */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <CursorGlow />
      <Nav />
      <span id="top" />
      <Hero />
      <Metrics />
      <div className="divider" style={{ marginTop: 'clamp(70px,10vw,120px)' }} />
      <WhiteLabelExplain />
      <div className="divider" />
      <Rubros />
      <div className="divider" />
      <HowItWorks />
      <div className="divider" />
      <Benefits />
      <div className="divider" />
      <Simulator />
      <div className="divider" />
      <Testimonials />
      <div className="divider" />
      <Faq />
      <Cta />
      <Footer />
    </MotionConfig>
  );
}
