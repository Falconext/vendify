'use client';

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
import {
  Icon, RUBROS, PANEL_SECTIONS, PLANS, METRICS, BRANDS,
  FEATURE_ICONS, STEP_ICONS, BENEFIT_ICONS,
} from './content.jsx';
import { useLang, LanguageProvider } from './i18n.jsx';

const LOGO = '/svg/vendify.svg';

// Backend de falconext-resellers (producción). Configurable en build con
// NEXT_PUBLIC_API_URL; por defecto apunta a la API de Falconext en producción.
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.falconext.pe/api';

/* ============ ATMOSPHERIC BACKGROUND ============ */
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

/* ============ CURSOR GLOW (hero) ============ */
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

/* ============ THEME TOGGLE ============ */
function ThemeToggle() {
  // Render inicial estable ('dark', igual que <html data-theme="dark"> en SSR) para
  // que servidor y primer render de cliente coincidan (sin leer el DOM en el estado
  // inicial → sin error de hidratación). El tema real ya lo aplicó el script noFlash
  // sobre <html> antes de pintar; aquí lo sincronizamos tras montar.
  const [theme, setTheme] = useState('dark');
  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') setTheme(current);
  }, []);
  const toggle = () => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('vendify-theme', next); } catch (e) { /* ignore */ }
      return next;
    });
  };
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );
}

/* ============ LANGUAGE TOGGLE ============ */
function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label={t.lang.label}>
      <button
        type="button"
        className={lang === 'en' ? 'on' : ''}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        {t.lang.en}
      </button>
      <span className="lang-sep" aria-hidden="true" />
      <button
        type="button"
        className={lang === 'es' ? 'on' : ''}
        aria-pressed={lang === 'es'}
        onClick={() => setLang('es')}
      >
        {t.lang.es}
      </button>
    </div>
  );
}

/* ============ NAVBAR ============ */
function Nav() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    [t.nav.whitelabel, '#white-label'],
    [t.nav.panel, '#panel'],
    [t.nav.how, '#how'],
    [t.nav.earnings, '#earnings'],
    [t.nav.faq, '#faq'],
  ];

  return (
    <motion.header
      className={`nav${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label={t.nav.home}>
          <img className="logo-mark" src={LOGO} alt="Vendify" />
          Vendify
        </a>
        <nav className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} className="hide-sm" href={href}>{label}</a>
          ))}
          <LangToggle />
          <ThemeToggle />
          <Magnetic href="#partner" className="nav-cta" strength={0.35}>{t.nav.cta}</Magnetic>
        </nav>
      </div>
    </motion.header>
  );
}

/* ============ HERO SHOWCASE (real POS screenshot) ============ */
function WhiteLabelCard() {
  const { t } = useLang();
  return (
    <div className="showcase-wrap">
      <div className="showcase">
        <span className="wl-tag">{t.showcase.tag}</span>
        <div className="browser">
          <div className="browser-bar">
            <span className="dot r" />
            <span className="dot y" />
            <span className="dot g" />
            <div className="url">{t.showcase.url}</div>
          </div>
          <img src="/panel/dashboard.png" alt={t.showcase.imgAlt} loading="eager" />
        </div>
      </div>
      <p className="wl-caption">
        {t.showcase.capPre} <b>{t.showcase.capStrong}</b> {t.showcase.capPost}
      </p>
    </div>
  );
}

/* ============ HERO ============ */
function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="wrap hero-center">
        <div className="hero-copy">
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            {t.hero.eyebrow}
          </motion.span>
          <h1>
            <MaskLine onMount delay={0.16}>{t.hero.line1}</MaskLine>
            <MaskLine onMount delay={0.28}><span className="grad">{t.hero.line2grad}</span>{t.hero.line2rest}</MaskLine>
          </h1>
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}>
            {t.hero.lede}<b>{t.hero.ledeStrong}</b>{t.hero.ledeEnd}
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.68, ease: EASE }}>
            <Magnetic href="#partner" className="btn btn-primary">
              {t.hero.ctaPrimary} <Icon name="arrowRight" size={17} />
            </Magnetic>
            <Magnetic href="#how" className="btn btn-ghost" strength={0.2}>{t.hero.ctaSecondary}</Magnetic>
          </motion.div>
          <motion.div className="proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.85 }}>
            <div className="avatars" aria-hidden="true">
              {['M', 'J', 'R', '+'].map((a) => <span key={a}>{a}</span>)}
            </div>
            <span><b>+320</b> {t.hero.proof}</span>
          </motion.div>
        </div>

        <motion.div className="hero-media" initial={{ opacity: 0, scale: 0.96, y: 26 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }}>
          <WhiteLabelCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ============ PARTNER LOGO MARQUEE ============ */
// Normaliza cualquier marca (estática o de la API) a la forma que usa el chip.
const brandLetter = (name) => (String(name || '?').trim().charAt(0) || '★').toUpperCase();
const normalizeStatic = (b) => ({ ...b, logo: null, letter: b.letter || brandLetter(b.name) });

// Convierte la respuesta de GET /branding/showcase al modelo del chip.
function mapShowcase(list) {
  return list.map((b) => ({
    name: b.name,
    domain: b.domain || '',
    logo: b.logo || null,
    letter: brandLetter(b.name),
    c1: b.primaryColor || '#4F46E5',
    c2: b.secondaryColor || '#312E81',
  }));
}

// Combina resellers reales (primero) con placeholders para mantener el marquee
// lleno, sin repetir marcas por nombre. Mínimo 5 chips para que el loop se vea bien.
function fillBrands(real, MIN = 5) {
  const seen = new Set(real.map((b) => b.name.toLowerCase()));
  const out = [...real];
  for (const b of BRANDS.map(normalizeStatic)) {
    if (out.length >= MIN) break;
    if (seen.has(b.name.toLowerCase())) continue;
    out.push(b);
    seen.add(b.name.toLowerCase());
  }
  return out;
}

function BrandStrip() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  // Arranca con placeholders (render de servidor / SSG y fallback si la API falla);
  // tras montar, intenta traer los resellers white-label reales de producción.
  const [brands, setBrands] = useState(() => BRANDS.map(normalizeStatic));

  useEffect(() => {
    let alive = true;
    fetch(`${API_URL}/branding/showcase`, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!alive || !json) return;
        const data = Array.isArray(json) ? json : json.data;
        if (!Array.isArray(data) || data.length === 0) return; // sin reales → placeholders
        setBrands(fillBrands(mapShowcase(data)));
      })
      .catch(() => { /* red/CORS caído → se quedan los placeholders */ });
    return () => { alive = false; };
  }, []);

  const row = [...brands, ...brands];
  return (
    <section className="brandstrip wrap" aria-label={t.brands.title}>
      <p className="brandstrip-title">{t.brands.title}</p>
      <div className="marquee" data-reduce={reduce ? 'true' : 'false'}>
        <div className="marquee-track">
          {row.map((b, i) => (
            <div className="brand-chip" key={`${b.name}-${i}`} aria-hidden={i >= brands.length}>
              <span className="brand-badge" style={{ background: `linear-gradient(135deg, ${b.c1}, ${b.c2})` }}>
                {b.logo
                  ? <img className="brand-badge-img" src={b.logo} alt="" loading="lazy" />
                  : b.letter}
              </span>
              <span className="brand-meta">
                <span className="brand-name">{b.name}</span>
                <span className="brand-domain">{b.domain}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ METRICS ============ */
function Metrics() {
  const { t } = useLang();
  const locale = t.meta.locale;
  return (
    <section className="metrics wrap">
      <motion.div className="metrics-grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
        {METRICS.map((m) => (
          <motion.div className="metric" key={m.key} variants={fadeUp}>
            <span className="n"><CountUp to={m.to} prefix={m.prefix === '$' ? t.meta.cur : (m.prefix || '')} suffix={m.suffix || ''} locale={locale} /></span>
            <span className="l">{t.metrics[m.key]}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ============ WHITE-LABEL EXPLAINER ============ */
function WhiteLabelExplain() {
  const { t } = useLang();
  return (
    <section className="band" id="white-label">
      <div className="wrap wl-explain">
        <Reveal>
          <span className="eyebrow">{t.wl.eyebrow}</span>
          <h2 style={{ fontSize: 'clamp(28px,4.4vw,46px)', marginTop: 18 }}>{t.wl.h2a}<br />{t.wl.h2b}</h2>
          <p style={{ color: 'var(--ink-2)', marginTop: 16, maxWidth: 460, fontSize: 17 }}>
            {t.wl.p1}
          </p>
          <p style={{ color: 'var(--muted)', marginTop: 12, maxWidth: 460, fontSize: 14.5 }}>
            {t.wl.p2pre}<b style={{ color: 'var(--ink-2)' }}>{t.wl.p2fee}</b>{t.wl.p2mid}
            <b style={{ color: 'var(--ink-2)' }}>{t.wl.p2strong}</b>{t.wl.p2end}
          </p>
          <motion.div className="feat-list" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {t.wl.features.map((f, i) => (
              <motion.div className="feat" key={f.title} variants={fadeUp} whileHover={{ x: 4 }}>
                <div className="ic"><Icon name={FEATURE_ICONS[i]} size={20} /></div>
                <div><h4>{f.title}</h4><p>{f.desc}</p></div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        <Reveal delay={0.1} aria-hidden="true">
          <div className="layers-box">
            <motion.div className="layer layer-top" whileInView={{ scale: [0.97, 1] }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
              <div className="layer-k">{t.wl.layerTopKicker}</div>
              <div className="layer-t">{t.wl.layerTopText}</div>
            </motion.div>
            <div className="layer-arrow"><Icon name="arrowDown" size={20} /></div>
            <div className="layer layer-bottom">
              <div className="layer-k">{t.wl.layerBottomKicker}</div>
              <div className="layer-t muted">{t.wl.layerBottomText}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ DISTRIBUTOR PANEL SHOWCASE (real screenshots) ============ */
// Galería con pestañas de las 6 secciones del Panel Distribuidor. Las imágenes
// son capturas REALES del panel white-label del sistema falconext-resellers.
function PanelShowcase() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const p = PANEL_SECTIONS[active];
  const sec = t.panel.sections[p.key];
  return (
    <section className="band" id="panel">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.panel.eyebrow}</span>
          <h2>{t.panel.h2}</h2>
          <p>{t.panel.p}</p>
        </Reveal>

        <Reveal className="rubros">
          <div className="rubro-tabs" role="tablist" aria-label={t.panel.eyebrow}>
            {PANEL_SECTIONS.map((ps, i) => (
              <button
                key={ps.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`rubro-tab${i === active ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                <Icon name={ps.icon} size={18} /> {t.panel.sections[ps.key].label}
              </button>
            ))}
          </div>

          <div className="panel-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.key}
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
                    <div className="url">{t.panel.url} · {sec.label}</div>
                  </div>
                  <img src={p.img} alt={sec.title} loading="lazy" />
                </div>
                <div className="panel-copy">
                  <h3>{sec.title}</h3>
                  <p>{sec.desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ INDUSTRIES ============ */
function Rubros() {
  const { t } = useLang();
  const [active, setActive] = useState(1); // real screenshot by default
  const r = RUBROS[active];
  const name = t.rubros.names[r.key];
  return (
    <section className="band" id="industries">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.rubros.eyebrow}</span>
          <h2>{t.rubros.h2}</h2>
          <p>{t.rubros.p}</p>
        </Reveal>

        <Reveal className="rubros">
          <div className="rubro-tabs" role="tablist" aria-label={t.rubros.eyebrow}>
            {RUBROS.map((rubro, i) => (
              <button
                key={rubro.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`rubro-tab${i === active ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                <Icon name={rubro.icon} size={18} /> {t.rubros.names[rubro.key]}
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
                    <div className="url">{t.rubros.urlSuffix} · {name}</div>
                  </div>
                  {r.ready ? (
                    <img src={r.img} alt={t.rubros.imgAlt(name)} loading="lazy" />
                  ) : (
                    <div className="rubro-ph">
                      <div className="rubro-ph-ic"><Icon name={r.icon} size={30} /></div>
                      <b>{name}</b>
                      <span>{t.rubros.soon}</span>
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

/* ============ HOW IT WORKS ============ */
function HowItWorks() {
  const { t } = useLang();
  return (
    <section className="band" id="how">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.how.eyebrow}</span>
          <h2>{t.how.h2}</h2>
          <p>{t.how.p}</p>
        </Reveal>
        <motion.div className="steps" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          {t.how.steps.map((s, i) => (
            <motion.div className="step" key={s.title} variants={fadeUp} whileHover={{ y: -6 }}>
              {i < t.how.steps.length - 1 && <span className="thread" />}
              <div className="num">{String(i + 1).padStart(2, '0')}</div>
              <div className="ic"><Icon name={STEP_ICONS[i]} /></div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ BENEFITS ============ */
function BenefitCard({ b, icon }) {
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
      <div className="ic"><Icon name={icon} /></div>
      <h4>{b.title}</h4>
      <p>{b.desc}</p>
    </motion.div>
  );
}

function Benefits() {
  const { t } = useLang();
  return (
    <section className="band">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.benefits.eyebrow}</span>
          <h2>{t.benefits.h2}</h2>
        </Reveal>
        <motion.div className="benefits" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {t.benefits.items.map((b, i) => <BenefitCard key={b.title} b={b} icon={BENEFIT_ICONS[i]} />)}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ EARNINGS SIMULATOR (per plan, volume discount) ============ */
// Current partner cost given the highest volume tier reached.
function costFor(plan, clients) {
  let tier = plan.tiers[0];
  for (const t of plan.tiers) if (clients >= t.min) tier = t;
  return tier.cost;
}
// Tier range label: "1–5", "6–15", "31+".
function tierLabel(tiers, i) {
  const min = tiers[i].min;
  const next = tiers[i + 1];
  return next ? `${min}–${next.min - 1}` : `${min}+`;
}

function Stepper({ value, onChange, min = 0, max = 999, addLabel, removeLabel, fieldLabel }) {
  const clamp = (n) => Math.max(min, Math.min(max, n));
  return (
    <div className="stepper">
      <button type="button" aria-label={removeLabel} onClick={() => onChange(clamp(value - 1))}>−</button>
      <input
        className="stepper-num"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => { const raw = e.target.value; onChange(raw === '' ? 0 : clamp(Number(raw) || 0)); }}
        onFocus={(e) => e.target.select()}
        aria-label={fieldLabel}
      />
      <button type="button" aria-label={addLabel} onClick={() => onChange(clamp(value + 1))}>+</button>
    </div>
  );
}

function PlanRow({ plan, row, onChange, t, money }) {
  const s = t.sim;
  const cost = costFor(plan, row.clients);
  const margin = Math.max(0, row.price - cost);
  const earn = useAnimatedNumber(margin * row.clients);
  const negative = row.price > 0 && row.price - cost <= 0;
  const pl = s.plans[plan.key];
  return (
    <motion.div className="plan-card" variants={fadeUp}>
      <div className="plan-head">
        <b>{pl.name}</b>
        <span className="plan-desc">{pl.desc}</span>
      </div>

      <div className="plan-field">
        <label>{s.volumeLabel}</label>
        <div className="tiers">
          {plan.tiers.map((tier, i) => (
            <div key={tier.min} className={`tier${tier.cost === cost ? ' on' : ''}`}>
              <span className="tr">{tierLabel(plan.tiers, i)}</span>
              <span className="tc">{money(tier.cost)}</span>
            </div>
          ))}
        </div>
        <div className="plan-costnow">{s.costNowPre}<b>{row.clients}</b>{s.costNowMid}<b>{money(cost)}</b>{s.costNowEnd}</div>
      </div>

      <div className="plan-field">
        <label htmlFor={`price-${plan.key}`}>{s.yourPrice}</label>
        <div className="price-input">
          <span className="cur">{t.meta.cur}</span>
          <input
            id={`price-${plan.key}`}
            type="number"
            min="0"
            inputMode="numeric"
            value={row.price}
            onChange={(e) => onChange({ price: Math.max(0, Number(e.target.value) || 0) })}
          />
          <span className="per">{t.meta.perMonth}</span>
        </div>
        {plan.market ? (
          <div className="plan-ref">
            <Icon name="tag" size={12} /> {s.marketPre}<b>{money(plan.market)}{s.marketPost}</b>
          </div>
        ) : null}
      </div>

      <div className={`plan-margin${negative ? ' neg' : ''}`}>
        {negative ? s.marginNeg : s.margin}
        <b>{money(margin)}</b>{s.marginPer}
      </div>

      <div className="plan-field">
        <label>{s.clientsLabel}</label>
        <Stepper
          value={row.clients}
          onChange={(v) => onChange({ clients: v })}
          addLabel={s.clientsLabel}
          removeLabel={s.clientsLabel}
          fieldLabel={`${pl.name} — ${s.clientsLabel}`}
        />
      </div>

      <div className="plan-earn">
        {s.earnPre}<b>{money(earn)}</b><small>{t.meta.perMonth}</small>
      </div>
    </motion.div>
  );
}

// Tarifa mensual de marca blanca, escalonada por total de clientes del reseller:
// hasta 20 clientes → 50, de 21 a 99 → 70, y desde 100 clientes → 100.
function whiteLabelFee(clients) {
  if (clients >= 100) return 100;
  if (clients > 20) return 70;
  return 50;
}

function Simulator() {
  const { t } = useLang();
  const s = t.sim;
  const fmt = (n) => Math.round(n).toLocaleString(t.meta.locale);
  const money = (n) => `${t.meta.cur}${fmt(n)}`;

  const [rows, setRows] = useState(PLANS.map((p) => ({ price: p.price, clients: p.defaultClients })));
  const [whiteLabel, setWhiteLabel] = useState(true);
  const update = (i) => (patch) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  const gross = PLANS.reduce((sum, p, i) => sum + Math.max(0, rows[i].price - costFor(p, rows[i].clients)) * rows[i].clients, 0);
  const totalClients = rows.reduce((acc, r) => acc + r.clients, 0);
  const fee = whiteLabel ? whiteLabelFee(totalClients) : 0;
  const net = gross - fee;
  const nAnim = useAnimatedNumber(net);
  const yAnim = useAnimatedNumber(net * 12);

  return (
    <section className="band" id="earnings">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{s.eyebrow}</span>
          <h2>{s.h2}</h2>
          <p>{s.p1}<b>{s.pStrong1}</b>{s.p2}<b>{s.pStrong2}</b>{s.p3}</p>
        </Reveal>

        <Reveal className="sim">
          <div className="mode-toggle" role="group" aria-label={s.modeLabel}>
            <button type="button" className={whiteLabel ? 'on' : ''} aria-pressed={whiteLabel} onClick={() => setWhiteLabel(true)}>
              {s.modeOnA} <small>{s.modeOnB}</small>
            </button>
            <button type="button" className={!whiteLabel ? 'on' : ''} aria-pressed={!whiteLabel} onClick={() => setWhiteLabel(false)}>
              {s.modeOffA} <small>{s.modeOffB}</small>
            </button>
          </div>

          <motion.div className="sim-plans" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {PLANS.map((p, i) => (
              <PlanRow key={p.key} plan={p} row={rows[i]} onChange={update(i)} t={t} money={money} />
            ))}
          </motion.div>

          <div className="sim-total">
            <div className="sim-total-fig">
              <div className="cap">{s.totalCap}</div>
              <div className="sim-money">{money(nAnim)}<small>{t.meta.perMonth}</small></div>
              <div className="sim-year">{s.yearPre}<b>{money(yAnim)}</b>{s.yearPost}</div>
              {whiteLabel && (
                <div className="sim-breakdown">{s.breakdown(money(gross), money(fee))}</div>
              )}
            </div>
            <div className="sim-explain">
              <p>{s.explain1pre}<b>{s.explain1a}</b>{s.explain1mid}<b>{s.explain1b}</b>{s.explain1end}</p>
              <p>{s.explain2pre}<b>{s.explain2fee}</b>{s.explain2end}</p>
              <p className="sim-live">
                {s.livePre}<b>{s.liveClients(totalClients)}</b>{s.liveMid(PLANS.length, whiteLabel)}<b>{money(net)}{t.meta.perMonth}</b>
              </p>
            </div>
          </div>

          <p className="sim-note">{s.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const { t } = useLang();
  return (
    <section className="band">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.testimonials.eyebrow}</span>
          <h2>{t.testimonials.h2}</h2>
        </Reveal>
        <motion.div className="tgrid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {t.testimonials.items.map((item) => (
            <motion.div className="tcard" key={item.name} variants={fadeUp} whileHover={{ y: -5 }}>
              <div className="stars" aria-label="5 / 5">★★★★★</div>
              <p>&ldquo;{item.quote}&rdquo;</p>
              <div className="who">
                <span className="av">{item.initials}</span>
                <span><span className="nm">{item.name}</span><span className="rl">{item.role}</span></span>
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
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section className="band" id="faq">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2>{t.faq.h2}</h2>
        </Reveal>
        <Reveal className="faq">
          {t.faq.items.map((f, i) => {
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

/* ============ FINAL CTA ============ */
function Cta() {
  const { t } = useLang();
  const c = t.cta;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ pn: '', pe: '', pw: '', pc: c.options[0] });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    if (!form.pn.trim() || !form.pe.trim()) return;
    setSent(true);
    // TODO: wire up to your backend / CRM to receive the application.
  }

  return (
    <section className="band" id="partner" style={{ paddingTop: 'clamp(30px,5vw,60px)' }}>
      <div className="wrap">
        <Reveal className="cta" y={40}>
          <div className="cta-in">
            <div>
              <h2>{c.h2}</h2>
              <p>{c.p}</p>
            </div>
            <form className="cta-form" onSubmit={onSubmit} noValidate>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" className="cta-ok show" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                    <div className="big">{c.okBig}</div>
                    {c.okSub}
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="fld"><label htmlFor="pn">{c.name}</label><input id="pn" type="text" required placeholder={c.namePh} value={form.pn} onChange={set('pn')} /></div>
                    <div className="two">
                      <div className="fld"><label htmlFor="pe">{c.email}</label><input id="pe" type="email" required placeholder={c.emailPh} value={form.pe} onChange={set('pe')} /></div>
                      <div className="fld"><label htmlFor="pw">{c.phone}</label><input id="pw" type="tel" placeholder={c.phonePh} value={form.pw} onChange={set('pw')} /></div>
                    </div>
                    <div className="fld">
                      <label htmlFor="pc">{c.clients}</label>
                      <select id="pc" value={form.pc} onChange={set('pc')}>
                        {c.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                    <motion.button className="cta-submit" type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                      {c.submit}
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
  const { t } = useLang();
  const f = t.footer;
  const cols = [
    [f.program, f.programLinks],
    [f.platform, f.platformLinks],
    [f.contact, f.contactLinks],
  ];
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a className="brand" href="#top" aria-label="Vendify">
            <img className="logo-mark" src={LOGO} alt="Vendify" />
            Vendify
          </a>
          <p>{f.tagline}</p>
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
        <span>© {new Date().getFullYear()} Vendify. {f.rights}</span>
        <span className="foot-note">{f.note}</span>
      </div>
    </footer>
  );
}

/* ============ APP ============ */
export default function Landing() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Background />
        <CursorGlow />
        <Nav />
        <span id="top" />
        <Hero />
        <BrandStrip />
        <Metrics />
        <div className="divider" style={{ marginTop: 'clamp(70px,10vw,120px)' }} />
        <WhiteLabelExplain />
        <div className="divider" />
        <PanelShowcase />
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
    </LanguageProvider>
  );
}
