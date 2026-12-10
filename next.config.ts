import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alte Adressen mit Tippfehler ("zoeliakiie") dauerhaft auf die korrigierten umleiten,
  // damit geteilte Links und Google-Treffer weiter funktionieren.
  async redirects() {
    return ['grad-der-behinderung', 'was-ist', 'zaehne'].map((name) => ({
      source: `/wissen/${name}-zoeliakiie`,
      destination: `/wissen/${name}-zoeliakie`,
      permanent: true,
    }));
  },
};

export default nextConfig;
