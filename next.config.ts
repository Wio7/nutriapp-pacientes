import type { NextConfig } from "next";

// Sello de esta compilación: el navegador lo compara con /api/version para saber si hay
// versión nueva (botón "Actualizar app"). En local se guarda en el entorno para que todos
// los procesos de la compilación lleven el mismo.
const sello =
  process.env.NODE_ENV !== "production"
    ? "dev"
    : (process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ?? process.env.VERCEL_DEPLOYMENT_ID ?? (process.env.SELLO_APP ??= `local-${Date.now().toString(36)}`));

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BUILD_ID: sello },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
