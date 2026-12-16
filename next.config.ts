import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index1.html',
        destination: '/catalogos',
        permanent: true,
      },
      // Antigos endereços de PDFs em /docs/
      {
        source: '/docs/asso.pdf',
        destination: '/catalogos/dierre-asso.pdf',
        permanent: true,
      },
      {
        source: '/docs/ps.pdf',
        destination: '/catalogos/portas-seccionadas-especificacoes.pdf',
        permanent: true,
      },
      {
        source: '/docs/psec.pdf',
        destination: '/catalogos/portas-seccionadas-catalogo.pdf',
        permanent: true,
      },
      {
        source: '/docs/geze.pdf',
        destination: '/catalogos/geze-sistemas-portas.pdf',
        permanent: true,
      },
      {
        source: '/docs/grades.pdf',
        destination: '/catalogos/grades-portas-enrolar.pdf',
        permanent: true,
      },
      {
        source: '/docs/gs.pdf',
        destination: '/catalogos/grades-lagarto.pdf',
        permanent: true,
      },
      {
        source: '/docs/cf.pdf',
        destination: '/catalogos/ninz-proget-corta-fogo.pdf',
        permanent: true,
      },
      {
        source: '/docs/evo.pdf',
        destination: '/catalogos/sommer-evo.pdf',
        permanent: true,
      },
      // Antigos endereços de PDFs em /catalogos/ com espaços
      {
        source: '/catalogos/Automatismos%20Sommer%20Sprint.pdf',
        destination: '/catalogos/sommer-sprint.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Sommer%20Marathon.pdf',
        destination: '/catalogos/sommer-marathon.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Sommer%20Twist.pdf',
        destination: '/catalogos/sommer-twist.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Sommer%20Duo%20Vision.pdf',
        destination: '/catalogos/sommer-duo-vision.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Sommer%20Emissor%20e%20Receptor.pdf',
        destination: '/catalogos/sommer-emissor-recetor.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Style%20Kit.pdf',
        destination: '/catalogos/genius-style-kit.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Falcon%2014-20.pdf',
        destination: '/catalogos/genius-falcon.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Linear.pdf',
        destination: '/catalogos/genius-linear.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Milord%20Kit.pdf',
        destination: '/catalogos/genius-milord-kit.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Elite.pdf',
        destination: '/catalogos/genius-elite.pdf',
        permanent: true,
      },
      {
        source: '/catalogos/Automatismos%20Genius%20-%20Trigon.pdf',
        destination: '/catalogos/genius-trigon.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
