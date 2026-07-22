/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the tracing root to this project (a parent lockfile exists higher up).
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
