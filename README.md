# Vendify Partners

Bilingual (EN default / ES) landing for Vendify's **reseller / white-label partner program**, targeted at the US market. Premium dark fintech aesthetic with elegant motion, built with **Next.js (App Router) + React + Framer Motion**.

## Develop

```bash
pnpm install
pnpm dev
```

Opens on `http://localhost:5173` (see the `dev` script). Default Next.js port is 3000.

## Production build

```bash
pnpm build      # optimized build in /.next
pnpm start      # serves the production build
```

## Structure

```
vendify/
├─ app/
│  ├─ layout.jsx        # root layout: next/font (Sora + Inter + JetBrains Mono),
│  │                    #   metadata, and the pre-paint theme/language script
│  ├─ page.jsx          # renders <Landing />
│  └─ globals.css       # brand tokens + all styles (dark/light themes)
├─ components/
│  ├─ Landing.jsx       # "use client" — full page + LanguageProvider + MotionConfig
│  ├─ i18n.jsx          # "use client" — bilingual dictionary (EN/ES) + provider/hook
│  ├─ motion.jsx        # "use client" — Reveal, MaskLine, CountUp, Magnetic, easings
│  └─ content.jsx       # "use client" — icons + numeric/structural data (plans, tiers)
├─ public/
│  ├─ hero-pos.png      # product screenshot (placeholder for real asset)
│  └─ svg/vendify.svg   # LOGO PLACEHOLDER — replace with the real logo
├─ next.config.mjs
└─ package.json
```

## Internationalization

- English is the default; a language toggle (EN/ES) in the navbar switches everything and
  persists to `localStorage` (`vendify-lang`). All copy lives in `components/i18n.jsx`.
- The pre-paint script in `app/layout.jsx` restores the saved theme and language before
  render to avoid a flash.

## Customize

- **Logo**: replace `public/svg/vendify.svg` (used in navbar and footer).
- **Copy**: edit the `en` / `es` dictionaries in `components/i18n.jsx`.
- **Pricing**: partner cost tiers, resale prices and `defaultClients` live in `PLANS`
  (`components/content.jsx`); the white-label fee is `WHITE_LABEL_FEE` in `Landing.jsx`.
- **Brand colors**: CSS tokens in `:root` inside `app/globals.css`
  (`--brand #6366F1`, `--brand-deep #4F46E5`, `--brand-2 #312E81`, `--money #34D399`).
- **Application form**: currently shows a local confirmation; wire the `submit` handler in
  `Landing.jsx` (see the `TODO`) to your backend / CRM.

Premium dark theme by default with a light theme available. Fully responsive and respects
`prefers-reduced-motion`.
