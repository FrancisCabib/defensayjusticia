import type { NextConfig } from "next";

const wpBaseUrl = process.env.NEXT_PUBLIC_WP_BASE_URL;

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      ...(wpBaseUrl
        ? [
            {
              protocol: new URL(wpBaseUrl).protocol.replace(":", "") as
                | "http"
                | "https",
              hostname: new URL(wpBaseUrl).hostname,
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "defensayjusticia.cl",
      },
      {
        // WP headless de producción (sirve la media: /wp-content/uploads/...).
        // El patrón derivado de NEXT_PUBLIC_WP_BASE_URL ya lo cubre cuando la
        // env var está seteada; lo dejamos explícito como red de seguridad.
        protocol: "https",
        hostname: "wp.defensayjusticia.cl",
      },
      {
        // Placeholders de equipo/casos hasta que el cliente entregue fotos reales.
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    // 301s desde las URLs WP en raíz hacia las subpáginas penales nuevas.
    // Preserva el SEO equity mientras migramos el área Penal a
    // /derecho-penal/[slug]/ (FORMATO_SUBPAGINAS_PENAL.md §3.2 / §10.4).
    return [
      {
        source: "/defensa-de-victimas-o-imputados",
        destination: "/derecho-penal/defensa-activa",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
