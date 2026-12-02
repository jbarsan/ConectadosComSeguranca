import type { NextConfig } from "next";

// Configuração padrão do Next.js otimizada para hospedagem na Vercel
const nextConfig: NextConfig = {
  // Otimização de imagens habilitada por padrão na Vercel
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
