export const EMPRESA = {
  nomeCurto: 'Multipreve',
  denominacao: 'Multipreve – Prevenção e Segurança, Lda',
  anoFundacao: 2001,
  cidade: 'Braga',
  moradaLinha1: 'Rua 5 de Outubro, Lote 5',
  moradaLinha2: 'Nogueira, 4715-238 Braga',
  moradaCompleta: 'Rua 5 de Outubro, Lote 5, Nogueira, 4715-238 Braga',
  telefoneDisplay: '253 687 060',
  telefoneHref: 'tel:+351253687060',
  telefoneNota: 'Chamada para a rede fixa nacional',
  faxDisplay: '253 687 062',
  email: 'geral@multipreve.pt',
  emailHref: 'mailto:geral@multipreve.pt',
  dominio: 'https://multipreve.pt',
  coordenadas: {
    lat: 41.532491,
    lng: -8.418167,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=41.532491,-8.418167',
  openStreetMapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-8.4232%2C41.5295%2C-8.4132%2C41.5355&layer=mapnik&marker=41.532491%2C-8.418167',
  redes: {
    facebook:
      'https://www.facebook.com/pages/Multipreve-Preven%C3%A7%C3%A3o-e-Seguran%C3%A7a-Lda/152760938198557',
    linkedin:
      'https://www.linkedin.com/in/multipreve-preven%C3%A7%C3%A3o-e-seguran%C3%A7a-0b695552/',
  },
  nipc: '505 674 629',
  conservatoria: 'C.R.C. de Braga',
  capitalSocial: '20.000 €',
  registos: [
    {
      codigo: 'IMPIC 106785 PUB',
      entidade: 'Instituto dos Mercados Públicos, do Imobiliário e da Construção',
      descricao: 'Habilitação registada no IMPIC para atividade no setor da construção.',
    },
    {
      codigo: 'ANPC n.º 378',
      entidade: 'Autoridade Nacional de Proteção Civil',
      descricao: 'Registo de entidade comercializadora e instaladora de equipamentos de segurança contra incêndio.',
    },
    {
      codigo: 'Portugal Sou Eu',
      entidade: 'Adesão Portugal Sou Eu',
      descricao: 'Reconhecimento associado à produção e valorização de fabrico nacional.',
    },
  ],
  marcas: [
    {
      nome: 'Dierre',
      segmento: 'Portas de segurança',
      href: '/produtos/portas-de-seguranca',
    },
    {
      nome: 'Geze',
      segmento: 'Portas automáticas de vidro',
      href: '/produtos/portas-automaticas-de-vidro',
    },
    {
      nome: 'Ninz',
      segmento: 'Portas corta-fogo e multiusos',
      href: '/produtos/portas-corta-fogo',
    },
    {
      nome: 'Sommer',
      segmento: 'Automatismos residenciais e industriais',
      href: '/produtos/automatismos',
    },
    {
      nome: 'Genius (Faac Group)',
      segmento: 'Automatismos para portões exteriores e garagens',
      href: '/produtos/automatismos',
    },
  ],
  livroReclamacoesUrl: 'https://www.livroreclamacoes.pt/',
} as const;

export const NAVEGACAO_PRODUTOS = [
  {
    slug: 'portas-seccionadas',
    nome: 'Portas seccionadas',
    subtitulo: 'Fabrico próprio · Residencial e industrial',
    href: '/produtos/portas-seccionadas',
    fabricoProprio: true,
  },
  {
    slug: 'grades-e-portas-de-enrolar',
    nome: 'Grades e portas de enrolar',
    subtitulo: 'Fabrico próprio · Enrolar, térmicas e lagarto',
    href: '/produtos/grades-e-portas-de-enrolar',
    fabricoProprio: true,
  },
  {
    slug: 'portas-de-seguranca',
    nome: 'Portas de segurança Dierre',
    subtitulo: 'Série ASSO · Duplo palhetão ou cilindro europeu',
    href: '/produtos/portas-de-seguranca',
    fabricoProprio: false,
  },
  {
    slug: 'portas-corta-fogo',
    nome: 'Portas corta-fogo Ninz',
    subtitulo: 'Série PROGET · REI 60 e REI 120',
    href: '/produtos/portas-corta-fogo',
    fabricoProprio: false,
  },
  {
    slug: 'portas-automaticas-de-vidro',
    nome: 'Portas automáticas de vidro Geze',
    subtitulo: 'Sistemas automáticos e ferragens de vidro',
    href: '/produtos/portas-automaticas-de-vidro',
    fabricoProprio: false,
  },
  {
    slug: 'automatismos',
    nome: 'Automatismos',
    subtitulo: 'Sommer e Genius (Faac Group)',
    href: '/produtos/automatismos',
    fabricoProprio: false,
  },
] as const;

export const CORES_SECCIONADAS = [
  {
    id: 'RAL9010',
    codigo: 'RAL 9010',
    nome: 'Branco',
    hex: '#F4F4F0',
    junta: '#C9C9C3',
    filete: '#FFFFFF',
    madeira: false,
  },
  {
    id: 'RAL6005',
    codigo: 'RAL 6005',
    nome: 'Verde musgo',
    hex: '#1E4332',
    junta: '#12291E',
    filete: '#2E5E47',
    madeira: false,
  },
  {
    id: 'RAL6009',
    codigo: 'RAL 6009',
    nome: 'Verde abeto',
    hex: '#26382E',
    junta: '#16211B',
    filete: '#384F42',
    madeira: false,
  },
  {
    id: 'RAL8014',
    codigo: 'RAL 8014',
    nome: 'Castanho sépia',
    hex: '#4A3628',
    junta: '#2E2118',
    filete: '#614836',
    madeira: false,
  },
  {
    id: 'RAL1015',
    codigo: 'RAL 1015',
    nome: 'Bege claro',
    hex: '#E4D8BE',
    junta: '#B8AD96',
    filete: '#F2E9D5',
    madeira: false,
  },
  {
    id: 'RAL9006',
    codigo: 'RAL 9006',
    nome: 'Metalizado alumínio',
    hex: '#A1A5A8',
    junta: '#73777A',
    filete: '#BDC1C4',
    madeira: false,
  },
  {
    id: 'MADEIRA-CLARA',
    codigo: 'Madeira clara',
    nome: 'Imitação de madeira clara',
    hex: '#B37B48',
    junta: '#784E29',
    filete: '#CA9360',
    madeira: true,
    veioEscuro: '#8C5C30',
    veioClaro: '#C48B57',
  },
  {
    id: 'MADEIRA-ESCURA',
    codigo: 'Madeira escura',
    nome: 'Imitação de madeira escura',
    hex: '#593722',
    junta: '#362013',
    filete: '#734A31',
    madeira: true,
    veioEscuro: '#3E2516',
    veioClaro: '#6B432B',
  },
] as const;

export type CorSeccionadaId = (typeof CORES_SECCIONADAS)[number]['id'];

export const ASSUNTOS_ORCAMENTO = [
  { value: 'portas-seccionadas', label: 'Portas seccionadas (fabrico próprio)' },
  { value: 'grades-e-portas-de-enrolar', label: 'Grades e portas de enrolar (fabrico próprio)' },
  { value: 'portas-de-seguranca', label: 'Portas de segurança Dierre' },
  { value: 'portas-corta-fogo', label: 'Portas corta-fogo e multiusos Ninz' },
  { value: 'portas-automaticas-de-vidro', label: 'Portas automáticas de vidro Geze' },
  { value: 'automatismos', label: 'Automatismos (Sommer e Genius)' },
  { value: 'material-contra-incendio', label: 'Material contra incêndio' },
  { value: 'assistencia-tecnica', label: 'Assistência técnica e reparações' },
  { value: 'outro', label: 'Outro assunto' },
] as const;

export const TIPOS_CLIENTE = [
  { value: 'particular', label: 'Particular' },
  { value: 'empresa', label: 'Empresa' },
  { value: 'condominio', label: 'Condomínio' },
] as const;
