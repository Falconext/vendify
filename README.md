# Vendify Partners

Landing page de reclutamiento de **resellers / partners** de Vendify (marca blanca).
Página estática ultra-moderna con animaciones, construida con **Vite** (HTML + CSS + JS vanilla, sin framework).

## Correr en desarrollo

```bash
cd vendify-partners
pnpm install
pnpm dev
```

Abre la URL que imprime Vite (por defecto `http://localhost:5173`).

## Build de producción

```bash
pnpm build      # genera /dist
pnpm preview    # sirve /dist localmente
```

## Estructura

```
vendify-partners/
├─ index.html          # markup de la landing
├─ src/
│  ├─ main.js          # interacciones (reveal, count-up, simulador, brand-swap, FAQ, form)
│  └─ styles.css       # estilos y tokens de marca Vendify
├─ public/svg/
│  └─ vendify.svg      # LOGO PLACEHOLDER — reemplázalo por el logo real
└─ package.json
```

## Personalizar

- **Logo**: reemplaza `public/svg/vendify.svg` por el logo real de Vendify (se usa en navbar y footer).
- **Cifras**: ajusta comisión `30%`, `+320 negocios`, testimonios en `index.html`, y `S/ 45` por
  cliente/mes en la constante `PER_CLIENT` de `src/main.js`.
- **Colores de marca**: definidos como tokens CSS en `:root` dentro de `src/styles.css`
  (`--brand #6366F1`, `--brand-deep #4F46E5`, `--brand-2 #312E81`, `--money #34D399`).
- **Formulario**: hoy muestra una confirmación local; conéctalo a tu backend o a WhatsApp
  en el handler `submit` de `src/main.js` (ver comentario `TODO`).

Tema oscuro premium fijo (decisión de diseño). Responsive y respeta `prefers-reduced-motion`.
