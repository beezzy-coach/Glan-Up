/**
 * GITHUB_PAGES=true : export statique pour la version de démonstration en ligne
 * (GitHub Pages ne sait servir que des fichiers, sans serveur Node.js).
 */
const isPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isPages && {
    output: "export",
    basePath: process.env.BASE_PATH ?? "",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
