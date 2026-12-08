/** @type {import('next').NextConfig} */
const nextConfig = {
  // `npm run build` writes a fully static site to ./out (upload its contents to any static host).
  output: "export",
  // Emit /about/index.html instead of /about.html so every host serves clean URLs.
  trailingSlash: true,
  // The image optimizer needs a server; serve images from /public as they are.
  images: { unoptimized: true },
  // Lets a production build run next to `npm run dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Security headers (HSTS etc.) can't be set from a static export:
  // they live in public/.htaccess for Apache/LiteSpeed hosts such as Hostinger.
};

export default nextConfig;
