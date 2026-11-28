import type { NextConfig } from "next";

// Rotas da versão anterior (login, painel e editores ligados ao Supabase).
// O código está em src/legacy/pages; os endereços antigos levam ao fluxo atual.
const toPreparar = ['/create', '/create1', '/create2', '/create3', '/speech/create', '/templates', '/signin', '/signup', '/auth', '/welcome'];
const toMeusDiscursos = ['/dashboard', '/dashboard1', '/profile', '/speech/:path*'];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...toPreparar.map(source => ({ source, destination: '/preparar', permanent: false })),
      ...toMeusDiscursos.map(source => ({ source, destination: '/meus-discursos', permanent: false })),
    ];
  },
};

export default nextConfig;
