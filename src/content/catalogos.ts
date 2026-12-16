export interface CatalogoPdf {
  id: string;
  titulo: string;
  descricao: string;
  marca: 'Multipreve' | 'Dierre' | 'Ninz' | 'Geze' | 'Sommer' | 'Genius';
  produtoSlug: string;
  href: string;
  tamanho: string;
  idiomaNota?: string;
}

export const CATALOGOS: CatalogoPdf[] = [
  // Fabrico próprio Multipreve
  {
    id: 'portas-seccionadas-catalogo',
    titulo: 'Portas Seccionadas: Catálogo Residencial e Industrial',
    descricao: 'Modelos Douro, Sado, Mondego, Tejo e Minho, tipos de montagem, visores e acabamentos.',
    marca: 'Multipreve',
    produtoSlug: 'portas-seccionadas',
    href: '/catalogos/portas-seccionadas-catalogo.pdf',
    tamanho: '447 KB',
  },
  {
    id: 'portas-seccionadas-especificacoes',
    titulo: 'Portas Seccionadas: Memória Descritiva e Especificações',
    descricao: 'Composição do painel de 40 mm, transmissão térmica, dimensões industriais, padieira e ombreira.',
    marca: 'Multipreve',
    produtoSlug: 'portas-seccionadas',
    href: '/catalogos/portas-seccionadas-especificacoes.pdf',
    tamanho: '411 KB',
  },
  {
    id: 'grades-portas-enrolar',
    titulo: 'Grades e Portas de Enrolar',
    descricao: 'Grades concha, aro e losango, portas planas, curvas, microperfuradas, alumínio, térmicas e espaço para rolo.',
    marca: 'Multipreve',
    produtoSlug: 'grades-e-portas-de-enrolar',
    href: '/catalogos/grades-portas-enrolar.pdf',
    tamanho: '2,2 MB',
  },
  {
    id: 'grades-lagarto',
    titulo: 'Grades de Lagarto',
    descricao: 'Perfis em aço galvanizado lacados, rolamentos de esferas, calha de girar e calha de levantar.',
    marca: 'Multipreve',
    produtoSlug: 'grades-e-portas-de-enrolar',
    href: '/catalogos/grades-lagarto.pdf',
    tamanho: '1,1 MB',
  },

  // Dierre
  {
    id: 'dierre-asso',
    titulo: 'Portas de Segurança Dierre: Série ASSO',
    descricao: 'Estrutura monobloco, bloco MIA, cilindro europeu, revestimentos em madeira, puxadores e esquemas de instalação.',
    marca: 'Dierre',
    produtoSlug: 'portas-de-seguranca',
    href: '/catalogos/dierre-asso.pdf',
    tamanho: '3,5 MB',
  },

  // Ninz
  {
    id: 'ninz-proget',
    titulo: 'Portas Corta-Fogo Ninz: Série PROGET',
    descricao: 'Portas de 1 e 2 folhas REI 60 e REI 120, folha de 60 mm, ferragens CE, óculos corta-fogo e métodos de instalação.',
    marca: 'Ninz',
    produtoSlug: 'portas-corta-fogo',
    href: '/catalogos/ninz-proget-corta-fogo.pdf',
    tamanho: '6,7 MB',
    idiomaNota: 'Documento em inglês',
  },

  // Geze
  {
    id: 'geze-sistemas',
    titulo: 'Sistemas de Portas e Vidro Geze',
    descricao: 'Documentação técnica do fabricante sobre sistemas de portas automáticas, ferragens para vidro e molas aéreas.',
    marca: 'Geze',
    produtoSlug: 'portas-automaticas-de-vidro',
    href: '/catalogos/geze-sistemas-portas.pdf',
    tamanho: '9,0 MB',
    idiomaNota: 'Documento técnico em inglês',
  },

  // Sommer
  {
    id: 'sommer-evo',
    titulo: 'Sommer Sprint Evolution: Ficha Técnica',
    descricao: 'Automatismo de garagem até 550 N com recetor FM 868,8 MHz integrado e deteção de obstáculos.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-evo.pdf',
    tamanho: '376 KB',
  },
  {
    id: 'sommer-sprint',
    titulo: 'Sommer Sprint: Catálogo',
    descricao: 'Especificações elétricas, velocidade e força de tração do automatismo Sprint.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-sprint.pdf',
    tamanho: '376 KB',
  },
  {
    id: 'sommer-marathon',
    titulo: 'Sommer Marathon (550 SL / 800 SL / 1100 SL)',
    descricao: 'Automatismos de garagem com sensor de esforço DPS, fecho automático e guia galvanizada.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-marathon.pdf',
    tamanho: '244 KB',
  },
  {
    id: 'sommer-duo-vision',
    titulo: 'Sommer Duo Vision (500 / 650)',
    descricao: 'Automatismo com caixa de comando separada para montagem em parede, sem necessidade de tomada no teto.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-duo-vision.pdf',
    tamanho: '197 KB',
  },
  {
    id: 'sommer-twist',
    titulo: 'Sommer Twist: Portões de Batente',
    descricao: 'Motor eletromecânico em aço inox e alumínio para folhas até 2500 mm e 200 kg.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-twist.pdf',
    tamanho: '253 KB',
  },
  {
    id: 'sommer-emissor-recetor',
    titulo: 'Sommer Emissor 4 Canais e Recetor 2 Canais',
    descricao: 'Emissor manual em aço inoxidável (alcance aprox. 50 m) e recetor externo em caixa PVC.',
    marca: 'Sommer',
    produtoSlug: 'automatismos',
    href: '/catalogos/sommer-emissor-recetor.pdf',
    tamanho: '352 KB',
  },

  // Genius (Faac Group)
  {
    id: 'genius-style-kit',
    titulo: 'Genius Style Kit: Portões de Correr',
    descricao: 'Kit completo com motorredutor Falcon M5C e placa Sprint 382 para portões de correr até 500 kg.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-style-kit.pdf',
    tamanho: '1,7 MB',
  },
  {
    id: 'genius-milord-kit',
    titulo: 'Genius Milord Kit: Portões de Correr',
    descricao: 'Kit 230 Vac com central Sprint 05 integrada, fotocélulas Vision, pirilampo e seletor de chave até 500 kg.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-milord-kit.pdf',
    tamanho: '1,1 MB',
    idiomaNota: 'Documento em inglês',
  },
  {
    id: 'genius-falcon',
    titulo: 'Genius Falcon (M14 / M20 / M20 3Ph)',
    descricao: 'Motorredutores eletromecânicos com fim de curso magnético para portões de correr pesados até 1400 kg ou 2000 kg.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-falcon.pdf',
    tamanho: '2,3 MB',
    idiomaNota: 'Documento em italiano',
  },
  {
    id: 'genius-elite',
    titulo: 'Genius Elite (300 / 400 / 24V)',
    descricao: 'Atuador eletromecânico em alumínio extrudido até 400 daN para portões de batente até 4 m por folha.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-elite.pdf',
    tamanho: '4,5 MB',
    idiomaNota: 'Documento em italiano',
  },
  {
    id: 'genius-linear',
    titulo: 'Genius Linear (300 / 400 / 24V)',
    descricao: 'Atuador linear com carter em alumínio, mecânica em bronze e aço, para folhas até 4 m.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-linear.pdf',
    tamanho: '2,0 MB',
    idiomaNota: 'Documento em italiano',
  },
  {
    id: 'genius-trigon',
    titulo: 'Genius Trigon 02: Braço Articulado',
    descricao: 'Motorredutor com braço articulado antiesmagamento para pilares largos e folhas até 3 m.',
    marca: 'Genius',
    produtoSlug: 'automatismos',
    href: '/catalogos/genius-trigon.pdf',
    tamanho: '2,1 MB',
    idiomaNota: 'Documento em italiano',
  },
];

export const GRUPOS_CATALOGOS: {
  marca: CatalogoPdf['marca'];
  titulo: string;
  nota: string;
}[] = [
  {
    marca: 'Multipreve',
    titulo: 'Fabrico próprio Multipreve',
    nota: 'Portas seccionadas residenciais e industriais, grades de enrolar, portas de enrolar e grades de lagarto.',
  },
  {
    marca: 'Dierre',
    titulo: 'Dierre: Portas de Segurança',
    nota: 'Série ASSO com fechadura de duplo palhetão (bloco MIA) ou cilindro europeu.',
  },
  {
    marca: 'Ninz',
    titulo: 'Ninz: Portas Corta-Fogo e Multiusos',
    nota: 'Série PROGET em classes REI 60 e REI 120, folha de 60 mm e acessórios certificados.',
  },
  {
    marca: 'Geze',
    titulo: 'Geze: Portas Automáticas e Sistemas de Vidro',
    nota: 'Documentação técnica de sistemas de portas automáticas, ferragens de vidro e molas aéreas.',
  },
  {
    marca: 'Sommer',
    titulo: 'Sommer: Automatismos',
    nota: 'Acionamentos de garagem, portões de batente e comandos rádio.',
  },
  {
    marca: 'Genius',
    titulo: 'Genius (Faac Group): Automatismos',
    nota: 'Kits residenciais e motores intensivos para portões de correr e de batente.',
  },
];
