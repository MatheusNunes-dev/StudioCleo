import type { NextConfig } from "next";

/**
 * O GitHub Pages só serve arquivos prontos, em um subcaminho com o nome do repositório.
 * O workflow define PAGES_BASE_PATH; sem ela, o build é o normal (Vercel e npm start).
 */
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath && { output: "export", basePath: pagesBasePath }),
  poweredByHeader: false,
  // Permite abrir o "npm run dev" pelo celular na mesma rede Wi-Fi. Não afeta produção.
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: Boolean(pagesBasePath),
  },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
