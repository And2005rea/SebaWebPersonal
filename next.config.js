/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Configuración para exportación estática
  images: {
    unoptimized: true, // Permitir exportación sin optimización de imágenes
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sebachuffer.com",
        pathname: "/material/**",
      },
      {
        protocol: "https",
        hostname: "static.misionesonline.news",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "ruptivecreative.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "acde.org.ar",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true, // Ignorar errores de ESLint durante la construcción
  },
  typescript: {
    ignoreBuildErrors: true, // Ignorar errores de TypeScript durante la construcción
  },
};

module.exports = nextConfig;
