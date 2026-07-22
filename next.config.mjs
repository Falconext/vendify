/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fully static landing → export to plain HTML/CSS/JS in `out/`.
  // Deploys anywhere (incl. a Vercel project not preset to Next.js).
  output: 'export',
  images: { unoptimized: true },
  // Pin the tracing root to this project (a parent lockfile exists higher up).
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
