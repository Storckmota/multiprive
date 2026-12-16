import type { MetadataRoute } from 'next';
import { EMPRESA } from '@/content/empresa';

export default function sitemap(): MetadataRoute.Sitemap {
  const rotas = [
    '',
    '/produtos',
    '/produtos/portas-seccionadas',
    '/produtos/grades-e-portas-de-enrolar',
    '/produtos/portas-de-seguranca',
    '/produtos/portas-corta-fogo',
    '/produtos/portas-automaticas-de-vidro',
    '/produtos/automatismos',
    '/servicos',
    '/assistencia-tecnica',
    '/catalogos',
    '/empresa',
    '/contactos',
    '/politica-de-privacidade',
  ];

  const agora = new Date();

  return rotas.map((rota) => ({
    url: `${EMPRESA.dominio}${rota}`,
    lastModified: agora,
    changeFrequency: rota === '' ? 'monthly' : 'yearly',
    priority: rota === '' ? 1 : rota.startsWith('/produtos/') ? 0.9 : 0.8,
  }));
}
