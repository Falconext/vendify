import { Inter, Sora, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// Premium type: Sora (display) + Inter (UI) + JetBrains Mono (labels).
// next/font self-hosts the files (no render-blocking Google request) and
// exposes each as a CSS variable consumed by globals.css.
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});
const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Vendify Partners — Facturación de marca blanca para revender como tuya',
  description:
    'Revende la plataforma de facturación de Vendify con tu propia marca y gana un margen recurrente por cada negocio que activas.',
  icons: { icon: '/svg/vendify.svg' },
};

export const viewport = {
  themeColor: '#0A0A12',
};

// Applies saved theme + language before paint, to avoid a flash. Default language: Spanish.
const noFlash = `(function(){try{var q=new URLSearchParams(window.location.search).get('theme');var t=(q==='light'||q==='dark')?q:localStorage.getItem('vendify-theme');if(!t)t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}try{var l=localStorage.getItem('vendify-lang');document.documentElement.setAttribute('lang',(l==='en'||l==='es')?l:'es');}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      data-theme="dark"
      className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
        {children}
      </body>
    </html>
  );
}
