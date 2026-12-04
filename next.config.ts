import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 é o padrão do Next; 90 é usado nas capas de projeto, que têm texto pequeno.
    qualities: [75, 90],
  },
};

export default nextConfig;
