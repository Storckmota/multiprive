export interface ImagemProduto {
  base: string; // sem extensão, ex.: /images/dierre-exterior-madeira
  width: number;
  height: number;
  alt: string;
}

export interface TabelaTecnica {
  titulo: string;
  colunas: string[];
  linhas: string[][];
  nota?: string;
}

export interface PerguntaFrequente {
  pergunta: string;
  resposta: string;
}

export interface ProdutoDetalhes {
  slug: string;
  nome: string;
  marca: string;
  fabricoProprio: boolean;
  resumoCurto: string;
  metaTitle: string;
  metaDescription: string;
  introducao: string;
  oQueE: string[];
  aplicacoes: { titulo: string; detalhe: string }[];
  opcoes: { titulo: string; itens: string[] }[];
  tabelas: TabelaTecnica[];
  imagens: ImagemProduto[];
  montagemAssistencia: string;
  catalogoIds: string[];
  faqs: PerguntaFrequente[];
  relacionados: string[];
}

export const PRODUTOS: Record<string, ProdutoDetalhes> = {
  'portas-seccionadas': {
    slug: 'portas-seccionadas',
    nome: 'Portas seccionadas',
    marca: 'Fabrico próprio Multipreve',
    fabricoProprio: true,
    resumoCurto:
      'Fabrico próprio em Braga para garagens residenciais e armazéns industriais, com painel isolado de 40 mm e abertura vertical que liberta o espaço frontal.',
    metaTitle: 'Portas Seccionadas em Braga | Fabrico Próprio | Multipreve',
    metaDescription:
      'Portas seccionadas residenciais e industriais de fabrico Multipreve em Braga. Painel isolado de 40 mm em aço pré-lacado, 8 acabamentos, montagem e assistência técnica.',
    introducao:
      'Fabricamos portas seccionadas à medida em Braga para moradias, condomínios e pavilhões industriais. A abertura vertical recolhe os painéis sob o teto sem ocupar espaço no exterior nem no interior da garagem.',
    oQueE: [
      'Cada painel é constituído por duas folhas de aço galvanizado e pré-lacado com 0,5 mm de espessura, reforçadas internamente com tiras metálicas de 1 mm e preenchidas com poliuretano expandido de alta densidade, sem CFC, conforme as normas DIN 4102 e DIN 18164.',
      'Com 40 mm de espessura total e coeficiente de transmissão térmica k = 0,40 kcal/m².°C, os painéis de 500 ou 600 mm de altura incorporam juntas intermédias, superiores, inferiores e laterais que protegem o interior contra água, vento, pó e ruído.',
      'Os rodízios em nylon deslizam dentro de guias galvanizadas em forma de C. Todas as ferragens, eixos, dobradiças, suportes e cavaletes são galvanizados, e as molas de torção são zincadas para resistir à corrosão.',
    ],
    aplicacoes: [
      {
        titulo: 'Garagens residenciais e condomínios',
        detalhe:
          'Adequada para edifícios novos ou reabilitação, sem invadir passeios nem a zona frontal de manobra.',
      },
      {
        titulo: 'Armazéns e pavilhões industriais',
        detalhe:
          'Versão industrial produzida entre 4000 e 7500 mm de largura e entre 3300 e 6000 mm de altura.',
      },
      {
        titulo: 'Espaços com necessidade de luz natural ou passagem pedonal',
        detalhe:
          'Possibilidade de integrar porta de serviço de 800 × 2000 mm, porta lateral, visores em policarbonato ou painéis envidraçados em alumínio.',
      },
    ],
    opcoes: [
      {
        titulo: 'Modelos residenciais e industriais',
        itens: [
          'Douro: painel de chapa de aço liso ou almofadado de 40 mm',
          'Sado: painel de madeira lisa ou almofadada de 40 mm',
          'Mondego: painel de chapa de aço liso de 30 mm',
          'Tejo (industrial): painel liso de 40 mm com opção de porta de serviço integrada',
          'Minho (envidraçada): painel em alumínio de 40 mm com envidraçamento em acrílico',
        ],
      },
      {
        titulo: 'Acabamentos e cores de série',
        itens: [
          'Branco (RAL 9010)',
          'Verde (RAL 6005 e RAL 6009)',
          'Castanho (RAL 8014)',
          'Bege (RAL 1015)',
          'Metalizado (RAL 9006)',
          'Imitação de madeira clara e imitação de madeira escura',
        ],
      },
      {
        titulo: 'Montagens e acessórios industriais',
        itens: [
          'Montagem horizontal, horizontal dupla (inclui versão com mola traseira), inclinada, sobre-elevada ou vertical',
          'Porta de serviço integrada (800 × 2000 mm), porta de serviço lateral e bandeiras',
          'Visores de 334 × 637 mm em policarbonato (simples, meia-lua ou com cruz)',
          'Ventiladores (250 × 100 mm ou 400 × 400 mm), elevador manual com 8 m de corrente, para-quedas de cabo e de mola',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Especificações do painel e da porta industrial',
        colunas: ['Característica', 'Especificação'],
        linhas: [
          ['Composição do painel', 'Duas folhas de aço galvanizado e pré-lacado (0,5 mm) com reforço interno de 1 mm'],
          ['Isolamento interno', 'Poliuretano expandido de alta densidade sem CFC (DIN 4102 e DIN 18164)'],
          ['Espessura do painel', '40 mm (modelo Mondego disponível em 30 mm)'],
          ['Altura de cada painel', '500 mm ou 600 mm'],
          ['Coeficiente térmico do isolamento', 'k = 0,40 kcal/m².°C'],
          ['Dimensões da versão industrial', 'Largura de 4000 a 7500 mm · Altura de 3300 a 6000 mm'],
          ['Estanquicidade', 'Juntas intermédias entre painéis e borrachas superior, inferior e laterais'],
          ['Ferragens e molas', 'Guias, dobradiças, eixos e suportes galvanizados; molas de torção zincadas; rodízios em nylon'],
        ],
      },
      {
        titulo: 'Requisitos de padieira e ombreira (versão industrial)',
        colunas: ['Tipo de ferragem', 'Padieira necessária', 'Ombreira mínima'],
        linhas: [
          ['Ferragem dupla', '300 a 500 mm', '100 mm'],
          ['Ferragem normal', 'Superior a 500 mm', '100 mm'],
          ['Ferragem vertical', 'Altura da porta + 500 mm', '100 mm'],
        ],
      },
    ],
    imagens: [
      {
        base: '/images/studio/hero-multipreve',
        width: 1344,
        height: 756,
        alt: 'Porta seccionada residencial de fabrico Multipreve em antracite instalada numa moradia contemporânea em Braga',
      },
      {
        base: '/images/studio/seccionada-madeira',
        width: 864,
        height: 1152,
        alt: 'Porta seccionada residencial em acabamento imitação de madeira escura integrada em fachada de pedra e reboco claro',
      },
      {
        base: '/images/studio/seccionada-industrial',
        width: 1344,
        height: 756,
        alt: 'Portas seccionadas industriais Multipreve em cinzento metalizado RAL 9006 com visores e porta de serviço integrada',
      },
      {
        base: '/images/studio/banner-arquitetura',
        width: 1344,
        height: 756,
        alt: 'Porta seccionada envidraçada em alumínio bronze para fachada residencial de arquitetura contemporânea',
      },
    ],
    montagemAssistencia:
      'A Multipreve executa o fabrico, a montagem em obra, a automatização com motores Sommer ou Genius e a assistência técnica posterior, tanto em moradias particulares como em garagens de condomínios e instalações industriais.',
    catalogoIds: ['portas-seccionadas-catalogo', 'portas-seccionadas-especificacoes'],
    faqs: [
      {
        pergunta: 'A porta seccionada ocupa espaço no exterior ao abrir?',
        resposta:
          'Não. Os painéis sobem verticalmente ao longo das guias laterais e recolhem junto ao teto, sem avançar para o exterior nem exigir folga frontal na garagem.',
      },
      {
        pergunta: 'Os painéis oferecem isolamento térmico e vedação contra chuva e vento?',
        resposta:
          'Sim. O painel de 40 mm inclui poliuretano expandido de alta densidade (k = 0,40 kcal/m².°C) e juntas de estanquicidade intermédias, superiores, inferiores e laterais contra água, vento, pó e ruído.',
      },
      {
        pergunta: 'É possível incluir uma porta pedonal numa porta seccionada industrial?',
        resposta:
          'Sim. Nas portas seccionadas industriais pode integrar-se uma porta de serviço com 800 × 2000 mm na própria folha, ou uma porta de serviço lateral, para separar a passagem de pessoas da dos veículos.',
      },
      {
        pergunta: 'Que padieira é necessária para instalar uma porta seccionada industrial?',
        resposta:
          'Com ferragem dupla são necessários 300 a 500 mm de padieira; com ferragem normal, mais de 500 mm; e em montagem vertical, a altura da porta mais 500 mm, sempre com ombreira de 100 mm.',
      },
    ],
    relacionados: ['automatismos', 'grades-e-portas-de-enrolar', 'portas-de-seguranca'],
  },

  'grades-e-portas-de-enrolar': {
    slug: 'grades-e-portas-de-enrolar',
    nome: 'Grades e portas de enrolar',
    marca: 'Fabrico próprio Multipreve',
    fabricoProprio: true,
    resumoCurto:
      'Fabrico próprio de grades de enrolar em varão de 8 mm, portas de enrolar fechadas, microperfuradas, em alumínio ou térmicas, e grades de lagarto.',
    metaTitle: 'Grades de Segurança e Portas de Enrolar em Braga | Multipreve',
    metaDescription:
      'Fabrico próprio Multipreve em Braga: grades de enrolar concha, aro e losango (varão 8 mm), portas de enrolar microperfuradas, alumínio e térmicas até 6 × 5 m, e grades de lagarto.',
    introducao:
      'Produzimos grades de segurança, portas de enrolar e grades de lagarto em aço galvanizado, lacado ou inox. Todos os modelos podem ser manuais ou automatizados e adaptam-se a montras comerciais, ourivesarias, armazéns e habitações.',
    oQueE: [
      'As grades de enrolar são construídas em varão de 8 mm nos modelos Concha, Aro e Losango. Na base integram 8 varões retos de reforço para impedir o acesso interior à fechadura, que tranca dos dois lados.',
      'As portas de enrolar existem em lâmina fechada (plana ou curva), lâmina microperfurada (mantém visibilidade da montra iluminada à noite), 100% alumínio (plana, microperfurada ou com visores em acrílico) e versão térmica com isolamento até 6 m de largura por 5 m de altura.',
      'As grades de lagarto são fabricadas em perfis de aço galvanizado, lacáveis na cor pretendida, com deslizamento por rolamentos de esferas superior ou inferior e opção de calha de girar ou de levantar.',
    ],
    aplicacoes: [
      {
        titulo: 'Lojas comerciais e ourivesarias',
        detalhe:
          'Grades concha, aro ou losango e lâminas microperfuradas que protegem o vão mantendo visibilidade da montra.',
      },
      {
        titulo: 'Armazéns, cais e indústria',
        detalhe:
          'Portas de enrolar fechadas em chapa galvanizada e portas térmicas até 6 m de largura com opção de guia antitempestade.',
      },
      {
        titulo: 'Habitações e serviços',
        detalhe:
          'Portas de enrolar 100% alumínio silenciosas e grades de lagarto com calha recolhível para vãos com espaço reduzido.',
      },
    ],
    opcoes: [
      {
        titulo: 'Grades de enrolar (varão de 8 mm)',
        itens: [
          'Modelos Concha, Aro e Losango',
          '8 varões retos de reforço na zona inferior da fechadura',
          'Acabamentos galvanizado, lacado ou inox; possibilidade de execução fixa',
        ],
      },
      {
        titulo: 'Portas de enrolar',
        itens: [
          'Fechada lâmina plana: chapa galvanizada 0,8 mm, largura de lâmina 95 mm',
          'Fechada lâmina curva: chapa galvanizada 0,7 mm, largura de lâmina 75 mm',
          'Microperfurada: chapa galvanizada, lacada ou inox',
          '100% alumínio: lâmina plana, com visores em acrílico ou microperfurada (com guia e baixeira 100% alumínio)',
          'Térmica lacada: isolamento térmico, largura até 6 m e altura até 5 m, opção de guia antitempestade',
        ],
      },
      {
        titulo: 'Grades de lagarto e automatização',
        itens: [
          'Grades de lagarto em aço galvanizado lacado na cor pretendida, com calha de girar ou de levantar',
          'Automatização central (no interior do tambor) ou lateral (para grandes dimensões) com quadro EASYIN e desembraiador manual em caso de falha de energia',
          'Tampas de rolo disponíveis: quadrada, em L, côncava ou plana',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Resumo das soluções de enrolar e grades',
        colunas: ['Linha', 'Material / Perfil', 'Acabamentos', 'Observações técnicas'],
        linhas: [
          ['Grades de enrolar', 'Varão de 8 mm (Concha, Aro, Losango)', 'Galvanizado, lacado ou inox', '8 varões retos inferiores de reforço; fechadura bilateral'],
          ['Porta fechada plana', 'Chapa galvanizada 0,8 mm (lâmina 95 mm)', 'Galvanizado, lacado ou inox', 'Guia normal 70 mm ou especial 100 mm'],
          ['Porta fechada curva', 'Chapa galvanizada 0,7 mm (lâmina 75 mm)', 'Galvanizado, lacado ou inox', 'Guia normal 70 mm ou especial 100 mm'],
          ['Porta microperfurada', 'Lâmina microperfurada em aço', 'Galvanizado, lacado ou inox', 'Indicada para montras com iluminação noturna'],
          ['Porta 100% alumínio', 'Plana, visores em acrílico ou microperfurada', 'Alumínio', 'Guia em alumínio de 110 mm e baixeira em alumínio'],
          ['Porta térmica', 'Lâmina isolada lacada', 'Lacada', 'Até 6 m largura × 5 m altura; guia de 110 mm; opção antitempestade'],
          ['Grade de lagarto', 'Perfis de aço galvanizado', 'Galvanizado ou lacado na cor pretendida', 'Rolamentos de esferas; calha de girar ou de levantar'],
        ],
      },
      {
        titulo: 'Espaço necessário para o rolo (cm) em função da altura da porta',
        colunas: ['Altura (mm)', 'Grades / Curva', 'Plana / Microperf.', 'Alumínio / Térmica'],
        linhas: [
          ['2000', '34 cm', '36 cm', '36 cm'],
          ['2500', '34 cm', '36 cm', '38 cm'],
          ['3000', '36 cm', '38 cm', '40 cm'],
          ['3500', '38 cm', '40 cm', '42 cm'],
          ['4000', '40 cm', '42 cm', '44 cm'],
          ['4500', '42 cm', '44 cm', '46 cm'],
        ],
        nota: 'Folga lateral (a): 70 mm em automatização central; 200 mm (lado do suporte) e 300 mm (lado do motor) em automatização lateral.',
      },
    ],
    imagens: [
      {
        base: '/images/studio/grades-montra',
        width: 864,
        height: 1152,
        alt: 'Grade de enrolar em varão metálico galvanizado modelo Losango instalada na montra de uma loja comercial',
      },
      {
        base: '/images/studio/enrolar-microperfurada',
        width: 1152,
        height: 864,
        alt: 'Porta de enrolar microperfurada em aço antracite com iluminação interior de montra comercial',
      },
      {
        base: '/images/studio/grade-lagarto',
        width: 1152,
        height: 864,
        alt: 'Grade de lagarto Multipreve em aço galvanizado aplicada na fachada de uma cafetaria',
      },
    ],
    montagemAssistencia:
      'Fabricamos à medida do vão, instalamos em obra (embutida, dentro do vão ou fora do vão), efetuamos a automatização central ou lateral e asseguramos a assistência técnica.',
    catalogoIds: ['grades-portas-enrolar', 'grades-lagarto'],
    faqs: [
      {
        pergunta: 'Posso automatizar uma grade ou porta de enrolar já existente?',
        resposta:
          'Sim. O motor redutor permite automatizar portas e grades de enrolar novas ou já instaladas, com comando por pulsador, fechadura de contacto ou emissor via rádio.',
      },
      {
        pergunta: 'O que acontece se faltar a energia elétrica numa porta de enrolar motorizada?',
        resposta:
          'O motor inclui desembraiador interno para abertura manual em caso de falha de energia, que também pode ser instalado no exterior protegido por caixa forte.',
      },
      {
        pergunta: 'Qual é a diferença entre a porta de enrolar microperfurada e a térmica?',
        resposta:
          'A microperfurada permite ver o interior da montra quando iluminada à noite. A térmica é fechada, oferece isolamento térmico e pode ser fabricada até 6 m de largura por 5 m de altura.',
      },
      {
        pergunta: 'As grades de lagarto têm opção sem obstáculo no pavimento?',
        resposta:
          'Sim. Estão disponíveis com calha de girar ou calha de levantar, além de deslizamento por rolamentos de esferas superior ou inferior consoante o espaço.',
      },
    ],
    relacionados: ['portas-seccionadas', 'portas-automaticas-de-vidro', 'automatismos'],
  },

  'portas-de-seguranca': {
    slug: 'portas-de-seguranca',
    nome: 'Portas de segurança Dierre',
    marca: 'Dierre · Série ASSO',
    fabricoProprio: false,
    resumoCurto:
      'Portas blindadas Dierre série ASSO com estrutura monobloco em aço eletrozincado, 4 pernos fixos, certificação anti-intrusão Classe 2 e opção de bloco MIA.',
    metaTitle: 'Portas de Segurança Dierre em Braga | Série ASSO | Multipreve',
    metaDescription:
      'Comercialização e instalação de portas de segurança Dierre série ASSO em Braga. Estrutura monobloco em aço, 4 pernos fixos, bloco MIA e cilindro europeu.',
    introducao:
      'Comercializamos e instalamos portas de segurança Dierre série ASSO para apartamentos e moradias. Combinam uma folha monobloco em aço com revestimentos em madeira e acabamentos de aros personalizáveis.',
    oQueE: [
      'A folha da série ASSO forma um monobloco compacto em chapa de aço eletrozincado reforçado com perfis verticais em forma de ómega, soldados por pontos. Do lado das dobradiças, 4 pernos fixos em varão de aço de 12 mm encaixam diretamente no aro quando a porta fecha.',
      'A fechadura está protegida no exterior por uma placa em aço manganésio e complementada pela tranca inferior lateral "Block" antialavanca. Pode ser equipada com fechadura de duplo palhetão (com bloco intercambiável MIA) ou cilindro de perfil europeu (incluindo versão ASSO 3 com cilindro de serviço).',
      'De série em todos os modelos, a soleira móvel a fio de pavimento veda contra correntes de ar e poeiras ao fechar e recolhe automaticamente ao abrir. O limitador de abertura por translação e as guarnições perimetrais em PVC ou EPDM completam a proteção.',
    ],
    aplicacoes: [
      {
        titulo: 'Entradas de apartamentos',
        detalhe:
          'Permite manter o aspeto pedido pelo condomínio na face exterior e escolher outro revestimento em madeira para o interior da habitação.',
      },
      {
        titulo: 'Moradias e entradas exteriores',
        detalhe:
          'Disponível com painéis de madeira para exterior e soluções estruturais com bandeiras superiores, laterais ou em arco.',
      },
      {
        titulo: 'Substituição de chave sem trocar a fechadura',
        detalhe:
          'Nas versões de duplo palhetão com sistema MIA, em caso de perda ou suspeita de cópia de chaves substitui-se apenas o segredo.',
      },
    ],
    opcoes: [
      {
        titulo: 'Sistemas de fecho',
        itens: [
          'Fechadura de duplo palhetão com bloco intercambiável MIA (chaves normais ou chave "Scatto")',
          'Fechadura de cilindro europeu (versão CE) com escudo de proteção ao cilindro e cilindros "New Power" ou "M Basic"',
          'Versão ASSO 3 com cilindro de serviço adicional',
        ],
      },
      {
        titulo: 'Revestimentos, puxadores e aros',
        itens: [
          'Painéis de revestimento em madeira (lisos ou trabalhados, como carvalho tingido, cerejeira ou nogueira envelhecida)',
          'Puxadores Creta (versão Graffa) ou Giugiaro Design (versão TOP) em bronze, prateado, latão polido, preto ou branco',
          'Coberturas de dobradiça opcionais "Modern" ou "Classic"',
          'Aro em castanho de série ou lacado em cores RAL por opção',
        ],
      },
      {
        titulo: 'Configurações de vão',
        itens: [
          'Porta simples de medidas de série ou sob medida',
          'Com bandeira superior, bandeira lateral, duas bandeiras laterais ou bandeira em arco (envidraçadas ou revestidas)',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Características técnicas: Dierre Série ASSO',
        colunas: ['Elemento', 'Especificação do fabricante'],
        linhas: [
          ['Estrutura da folha', 'Monobloco em chapa de aço eletrozincado com reforços verticais em ómega soldados por pontos'],
          ['Certificação anti-intrusão', 'Classe 2 segundo ENV 1627 · Homologação IFT de Rosenheim'],
          ['Pernos fixos', '4 pernos fixos em aço (varão de 12 mm) do lado das dobradiças'],
          ['Proteção da fechadura', 'Placa externa ao manganésio e tranca inferior lateral "Block" antialavanca'],
          ['Fechadura', 'Duplo palhetão com bloco MIA ou cilindro de perfil europeu (CE)'],
          ['Vedação e conforto', 'Soleira móvel regulável de série e guarnições perimetrais em PVC ou EPDM'],
          ['Controlo de abertura', 'Limitador de abertura por translação integrado no aro'],
          ['Afinação', 'Dobradiças reguláveis em altura'],
        ],
      },
    ],
    imagens: [
      {
        base: '/images/studio/dierre-seguranca',
        width: 864,
        height: 1152,
        alt: 'Porta de segurança Dierre série ASSO com painel em carvalho e puxador em bronze instalada em entrada residencial',
      },
      {
        base: '/images/studio/dierre-fechadura',
        width: 1152,
        height: 864,
        alt: 'Pormenor técnico dos pernos em aço cromado, escudo de proteção e puxador em bronze de porta blindada Dierre',
      },
    ],
    montagemAssistencia:
      'A Multipreve trata da medição no local, fornecimento da porta configurada, montagem completa em obra (incluindo pré-aro e afinação final) e assistência técnica futura.',
    catalogoIds: ['dierre-asso'],
    faqs: [
      {
        pergunta: 'Como funciona o bloco MIA se eu perder uma chave?',
        resposta:
          'Nas portas Dierre com fechadura de duplo palhetão, o sistema MIA permite retirar apenas o núcleo do segredo através de dois parafusos e colocar um bloco novo com novas chaves, sem substituir a fechadura completa.',
      },
      {
        pergunta: 'Qual é a classe de segurança anti-intrusão da série ASSO?',
        resposta:
          'Conforme o catálogo técnico Dierre, a série ASSO possui certificação anti-intrusão Classe 2 segundo a norma ENV 1627 e homologação pelo IFT de Rosenheim.',
      },
      {
        pergunta: 'É possível escolher a cor do aro e o acabamento dos puxadores?',
        resposta:
          'Sim. Além da cor castanha de série, os aros podem ser fornecidos em várias cores RAL. Os puxadores estão disponíveis em bronze, prateado, latão polido, preto ou branco.',
      },
      {
        pergunta: 'A porta ASSO pode levar bandeiras laterais ou superiores?',
        resposta:
          'Sim. A estrutura admite composições com bandeira superior, bandeira lateral, duas bandeiras laterais ou bandeira em arco, envidraçadas ou revestidas como a folha.',
      },
    ],
    relacionados: ['portas-corta-fogo', 'portas-seccionadas', 'grades-e-portas-de-enrolar'],
  },

  'portas-corta-fogo': {
    slug: 'portas-corta-fogo',
    nome: 'Portas corta-fogo e multiusos Ninz',
    marca: 'Ninz Firedoors · Série PROGET',
    fabricoProprio: false,
    resumoCurto:
      'Portas corta-fogo metálicas Ninz série PROGET de 1 ou 2 folhas nas classes REI 60 e REI 120, com folha de 60 mm e ferragens certificadas CE.',
    metaTitle: 'Portas Corta-Fogo Ninz em Braga | REI 60 e REI 120 | Multipreve',
    metaDescription:
      'Portas corta-fogo e multiusos Ninz PROGET em Braga. Classes REI 60 e REI 120 de 1 e 2 folhas, folha de 60 mm, instalação e assistência técnica pela Multipreve.',
    introducao:
      'Fornecemos, instalamos e prestamos assistência a portas corta-fogo e multiusos Ninz Firedoors. A série PROGET oferece versões de 1 e 2 folhas nas classes REI 60 e REI 120, ensaiadas segundo as normas UNI 9723 e EN 1634-1.',
    oQueE: [
      'A folha tem espessura única de 60 mm e é fabricada em chapa de aço galvanizado a quente pelo processo Sendzimir, quinada e eletrosoldada, com reforços internos em aço galvanizado (preparados para mola aérea e barra antipânico) e preenchimento rígido em lã mineral tratada.',
      'O aro standard, igualmente em chapa galvanizada Sendzimir, integra ranhuras para junta termo-expansiva e assenta diretamente sobre o pavimento acabado sem rebaixo inferior. A pintura em pó termoendurecível epóxi-poliéster é curada em forno a 180 °C com espessura superior a 70 mícrons e acabamento antirrisco.',
      'Cada folha dispõe de 2 dobradiças de três abas (uma com rolamento de esferas e regulação vertical com marcação CE segundo EN 1935, até 160 kg e 200.000 ciclos, e outra com mola de fecho automático), além de pernos de segurança do lado das dobradiças, fechadura reversível com marcação CE (EN 12209) e puxador corta-fogo em nylon PA6 preto com alma de aço.',
    ],
    aplicacoes: [
      {
        titulo: 'Garagens e zonas comuns de condomínios',
        detalhe:
          'Compartimentação entre parques de estacionamento, caixas de escadas, casas das máquinas e arrecadações.',
      },
      {
        titulo: 'Edifícios comerciais, serviços e equipamentos públicos',
        detalhe:
          'Portas de 1 ou 2 folhas configuráveis com barra antipânico, mola aérea e óculos com vidro corta-fogo.',
      },
      {
        titulo: 'Indústria, armazéns e zonas técnicas',
        detalhe:
          'Instalação em alvenaria com garras para argamassa, em pré-aro metálico ou por fixação direta com parafusos de expansão.',
      },
    ],
    opcoes: [
      {
        titulo: 'Configurações e resistência ao fogo',
        itens: [
          '1 folha: disponível nas classes REI 60 e REI 120',
          '2 folhas: disponível nas classes REI 60 e REI 120',
          'Sentido de abertura à esquerda ou à direita (indicado na encomenda)',
          'Personalizável numa ampla seleção de cores RAL',
        ],
      },
      {
        titulo: 'Métodos de instalação certificados',
        itens: [
          'Instalação standard com garras de chumbamento para argamassa (cortes de 80 × 200 mm)',
          'Instalação a seco com parafusos sobre pré-aro metálico isolado (perfis 30 × 15 mm)',
          'Instalação a seco com parafusos de expansão diretamente na parede (betão, tijolo maciço ou semi-maciço)',
        ],
      },
      {
        titulo: 'Óculos com vidro corta-fogo e acessórios opcionais',
        itens: [
          'Óculos redondos: Ø 300 mm ou Ø 400 mm',
          'Óculos retangulares: 300 × 400 mm, 400 × 600 mm ou 400 × 1200 mm',
          'Espessura do vidro corta-fogo estratificado: 21 mm (REI 60) ou 53 mm (REI 120)',
          'Cilindro de perfil europeu, mola aérea, barra antipânico e junta de batente sob pedido',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Dados técnicos confirmados: Ninz PROGET',
        colunas: ['Característica', 'Especificação'],
        linhas: [
          ['Classes de resistência (catálogo)', 'REI 60 e REI 120 (1 folha e 2 folhas)'],
          ['Normas de ensaio ao fogo', 'UNI 9723 e EN 1634-1'],
          ['Espessura da folha', '60 mm'],
          ['Material da folha e do aro', 'Chapa de aço galvanizado a quente "Sendzimir" com isolamento em lã mineral'],
          ['Pintura', 'Pó epóxi-poliéster em forno a 180 °C, camada > 70 mícrons, acabamento casca de laranja antirrisco'],
          ['Dobradiças (por folha)', '2 dobradiças de 3 abas (1 com rolamento CE EN 1935 até 160 kg / 200.000 ciclos + 1 com mola de fecho)'],
          ['Fechadura e puxador', 'Fechadura reversível CE EN 12209 preparada para cilindro europeu; puxador PA6 preto com alma de aço'],
          ['Vedação ao fogo', 'Junta termo-expansiva nos perfis verticais do aro e no perfil central (2 folhas)'],
        ],
      },
    ],
    imagens: [
      {
        base: '/images/studio/ninz-corta-fogo',
        width: 1152,
        height: 864,
        alt: 'Portas corta-fogo duplas Ninz PROGET com barras antipânico instaladas num corredor técnico em betão arquitetónico',
      },
    ],
    montagemAssistencia:
      'A Multipreve está registada na ANPC (n.º 378) e no IMPIC (106785 PUB). Asseguramos fornecimento, instalação segundo o tipo de parede, colocação de acessórios e assistência técnica a portas corta-fogo em condomínios e empresas.',
    catalogoIds: ['ninz-proget'],
    faqs: [
      {
        pergunta: 'Que classes de resistência ao fogo existem na gama Ninz PROGET?',
        resposta:
          'De acordo com a ficha técnica Ninz PROGET disponível, tanto as portas de 1 folha como as de 2 folhas existem nas classes REI 60 e REI 120.',
      },
      {
        pergunta: 'As portas corta-fogo Ninz podem levar vidro?',
        resposta:
          'Sim. Sob pedido, as portas REI 60 e REI 120 podem ser equipadas com óculos redondos (Ø 300 ou Ø 400 mm) ou retangulares (300 × 400, 400 × 600 ou 400 × 1200 mm) em vidro corta-fogo estratificado de 21 mm (REI 60) ou 53 mm (REI 120).',
      },
      {
        pergunta: 'É obrigatório chumbar o aro com argamassa?',
        resposta:
          'O chumbamento com garras e argamassa é o método standard, mas a gama PROGET dispõe também de métodos certificados de instalação a seco sobre pré-aro metálico ou com parafusos de expansão diretos na parede.',
      },
      {
        pergunta: 'A Multipreve faz reparação de portas corta-fogo em condomínios?',
        resposta:
          'Sim. Fazemos assistência técnica a portas corta-fogo para particulares, empresas e administrações de condomínios.',
      },
    ],
    relacionados: ['portas-de-seguranca', 'portas-automaticas-de-vidro', 'portas-seccionadas'],
  },

  'portas-automaticas-de-vidro': {
    slug: 'portas-automaticas-de-vidro',
    nome: 'Portas automáticas de vidro Geze',
    marca: 'Geze',
    fabricoProprio: false,
    resumoCurto:
      'Sistemas de portas automáticas de vidro, ferragens para portas de correr em vidro e molas aéreas Geze para comércio, serviços e edifícios públicos.',
    metaTitle: 'Portas Automáticas de Vidro Geze em Braga | Multipreve',
    metaDescription:
      'Fornecimento, montagem e assistência técnica de portas automáticas de vidro e ferragens Geze em Braga. Soluções para lojas, escritórios, hotéis e edifícios públicos.',
    introducao:
      'Fornecemos e instalamos sistemas de portas automáticas de vidro Geze para acessos comerciais e de serviços. A gama do fabricante alemão inclui acionamentos automáticos de perfil estreito, ferragens integradas para vidro e sistemas de fecho controlado.',
    oQueE: [
      'As portas automáticas de vidro facilitam a entrada sem contacto manual, reduzem perdas térmicas por fecho controlado e adaptam-se a fachadas envidraçadas onde a transparência e o conforto de passagem são prioritários.',
      'A documentação técnica Geze abrange sistemas automáticos da linha Slimdrive, sistemas de vidro integrado (GEZE-IGG e GEZE-MGG), paredes deslizantes manuais em vidro (GEZE-MSW), ferragens de correr (como a linha Perlan) e molas aéreas ou integradas (como TS 5000 e Boxer) para portas de batente e corta-fogo.',
      'A escolha do modelo e dos acessórios (seletores de programa, botões de cotovelo, sensores e acabamentos em prata, bronze escuro, branco, inox ou cor RAL) é definida em função da largura do vão, peso das folhas e tráfego previsto.',
    ],
    aplicacoes: [
      {
        titulo: 'Comércio, farmácias e centros comerciais',
        detalhe:
          'Abertura automática silenciosa que facilita a entrada de clientes com carrinhos, sacos ou mobilidade condicionada.',
      },
      {
        titulo: 'Escritórios, clínicas, hotéis e bancos',
        detalhe:
          'Integração limpa em fachadas de vidro com acabamentos metálicos discretos e controlo de acessos.',
      },
      {
        titulo: 'Edifícios públicos e zonas de passagem frequente',
        detalhe:
          'Sistemas de portas automáticas, molas hidráulicas com fecho retardado e saídas de emergência compatíveis.',
      },
    ],
    opcoes: [
      {
        titulo: 'Sistemas Geze presentes na documentação técnica',
        itens: [
          'Sistemas automáticos de portas (família Slimdrive)',
          'Sistemas de vidro integrado (GEZE-IGG, GEZE-MGG) e divisórias deslizantes manuais em vidro (GEZE-MSW)',
          'Ferragens para portas de correr de folha única ou dupla (ex.: GEZE Perlan 120 para portas em vidro sem aro)',
          'Molas aéreas com calha guia (ex.: série TS 5000, versões com fecho retardado ou seletor de folhas) e molas ocultas integradas (Boxer)',
        ],
      },
      {
        titulo: 'Acabamentos e comandos',
        itens: [
          'Acabamentos metálicos: prata, bronze escuro, branco, efeito inox, latão ou cor RAL sob pedido (conforme a série)',
          'Comandos e seletores: seletor de programa com visor, seletor de chave e botão de cotovelo',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Famílias Geze e aplicações típicas',
        colunas: ['Família / Sistema', 'Aplicação', 'Notas da documentação técnica'],
        linhas: [
          ['Sistemas automáticos (Slimdrive)', 'Entradas comerciais, hotéis, clínicas e escritórios', 'Operador automático para portas de vidro em fachadas e átrios'],
          ['Sistemas de vidro (IGG / MGG / MSW)', 'Montras, divisórias e acessos totalmente envidraçados', 'Ferragens integradas no vidro e paredes deslizantes manuais'],
          ['Ferragens de correr (Perlan 120)', 'Portas de correr interiores com ou sem caixilho', 'Instalação standard ou para folha de vidro sem aro'],
          ['Molas de porta (TS 5000 / Boxer)', 'Portas de batente e portas corta-fogo ou de fumo', 'Força regulável EN 1154; opção de fecho retardado e coordenação de 2 folhas'],
        ],
        nota: 'As dimensões máximas de folha, peso suportado e seleção de sensores são confirmados no levantamento técnico em obra.',
      },
    ],
    imagens: [
      {
        base: '/images/studio/geze-porta-vidro',
        width: 1344,
        height: 756,
        alt: 'Porta automática de correr em vidro sem caixilho com operador superior estreito Geze numa entrada comercial',
      },
    ],
    montagemAssistencia:
      'A Multipreve avalia o vão no local, propõe o sistema Geze adequado ao tráfego e à arquitetura da entrada, realiza a montagem completa e assegura a assistência técnica.',
    catalogoIds: ['geze-sistemas'],
    faqs: [
      {
        pergunta: 'A Multipreve instala apenas o operador ou a porta completa?',
        resposta:
          'Asseguramos a comercialização, montagem completa em obra e assistência técnica aos sistemas Geze, articulando a escolha do modelo com as condições do vão existente.',
      },
      {
        pergunta: 'Os sistemas Geze servem apenas para portas automáticas de correr?',
        resposta:
          'Não. Além de portas automáticas de correr em vidro, a gama Geze inclui ferragens para vidro integrado (IGG/MGG), paredes deslizantes manuais (MSW), ferragens de correr (Perlan) e molas aéreas ou ocultas (TS 5000 e Boxer).',
      },
      {
        pergunta: 'É possível escolher a cor dos perfis e tampas?',
        resposta:
          'Consoante o equipamento, existem acabamentos em prata, branco, bronze escuro, inox e lacagem em cores RAL sob pedido.',
      },
    ],
    relacionados: ['grades-e-portas-de-enrolar', 'portas-corta-fogo', 'automatismos'],
  },

  automatismos: {
    slug: 'automatismos',
    nome: 'Automatismos residenciais e industriais',
    marca: 'Sommer · Genius (Faac Group)',
    fabricoProprio: false,
    resumoCurto:
      'Motores Sommer e Genius (Faac Group) para portões de garagem (seccionados, basculantes e de fole) e portões exteriores de batente ou de correr.',
    metaTitle: 'Automatismos para Portões em Braga | Sommer e Genius | Multipreve',
    metaDescription:
      'Automatismos residenciais e industriais Sommer e Genius (Faac Group) em Braga. Motores para portões de garagem, batente e correr até 2000 kg, com montagem e assistência.',
    introducao:
      'Comercializamos, instalamos e reparamos automatismos Sommer e Genius (Faac Group) para garagens particulares, condomínios e portões exteriores pesados. Escolhemos o motor certo em função do tipo de portão, peso da folha e frequência de manobras.',
    oQueE: [
      'A linha Sommer cobre automatismos de garagem silenciosos com deteção automática de obstáculos e marcha suave regulada (Sprint, Marathon e Duo Vision, este último com caixa de comando separada na parede sem precisar de tomada no teto), além do motor de batente Twist e emissores/recetores rádio.',
      'A linha Genius (Faac Group) responde tanto a portões residenciais de correr em kit completo (Style Kit e Milord Kit até 500 kg) como a portões pesados ou de uso intensivo: Falcon até 1400 ou 2000 kg para correr, e atuadores Elite, Linear e braço articulado Trigon 02 para portões de batente.',
      'Todos os sistemas admitem acessórios de segurança e comando (fotocélulas, pirilampo, seletores de chave e emissores rádio) e permitem desbloqueio manual em caso de falha elétrica.',
    ],
    aplicacoes: [
      {
        titulo: 'Portões de garagem (seccionados, basculantes e de fole)',
        detalhe:
          'Sommer Sprint Evolution, Marathon (550 SL, 800 SL e 1100 SL) e Duo Vision (500 e 650), com proteção antiesmagamento eletrónica.',
      },
      {
        titulo: 'Portões exteriores de correr',
        detalhe:
          'Genius Style Kit e Milord Kit (até 500 kg) para habitações, e Genius Falcon M14/M20 (até 1400 kg ou 2000 kg) para portões pesados e condomínios.',
      },
      {
        titulo: 'Portões exteriores de batente',
        detalhe:
          'Sommer Twist (folha até 2500 mm / 200 kg), Genius Elite e Linear (até 4 m por folha, versões 24 V para uso intensivo) e Trigon 02 para pilares largos.',
      },
    ],
    opcoes: [
      {
        titulo: 'Gama Sommer',
        itens: [
          'Sprint Evolution: 550 N, velocidade máx. 160 mm/s, recetor FM 868,8 MHz integrado e iluminação',
          'Marathon (550 SL, 800 SL, 1100 SL): sensor de esforço DPS, fecho automático ajustável e guia galvanizada',
          'Duo Vision (500 N / 650 N): caixa da placa separada para parede (dispensa tomada no teto), para portas até 3500 mm',
          'Twist (1 ou 2 folhas): aço inox e alumínio, sem batente final, até 2500 mm e 200 kg por folha',
          'Emissor manual de 4 canais em inox (alcance aprox. 50 m) e recetor externo de 2 canais',
        ],
      },
      {
        titulo: 'Gama Genius (Faac Group)',
        itens: [
          'Style Kit: kit completo para portões de correr até 500 kg com motor Falcon M5C e placa Sprint 382',
          'Milord Kit: kit 230 Vac até 500 kg com central Sprint 05 integrada, fotocélulas Vision, pirilampo e seletor de chave',
          'Falcon (M14 / M20 / M20 3Ph): motorredutor com fim de curso magnético para correr até 1400 kg ou 2000 kg (230 V / 400 V)',
          'Elite e Linear (300 / 400 / 324 / 424 24 V): atuadores irreversíveis em alumínio, mecânica bronze/aço, impulso até 400 daN, folhas até 4 m',
          'Trigon 02 (230 V / 24 V): braço articulado antiesmagamento para pilares largos, folhas até 3 m',
        ],
      },
    ],
    tabelas: [
      {
        titulo: 'Comparativo rápido: Sommer',
        colunas: ['Modelo', 'Tipo de portão', 'Capacidade / Força', 'Destaques técnicos'],
        linhas: [
          ['Sprint Evolution', 'Garagem (seccionado / basculante)', '550 N · 160 mm/s', 'Recetor FM 868,8 MHz integrado, deteção de obstáculos, 230 V'],
          ['Marathon 550 / 800 / 1100 SL', 'Garagem residencial / intensivo', 'Versões 550, 800 e 1100 SL', 'Sensor de esforço DPS, fecho automático, percurso 3400 mm disponível'],
          ['Duo Vision 500 / 650', 'Garagem (basculante, seccionado, folhas)', '500 N ou 650 N · larg. até 3500 mm', 'Caixa de comando na parede com luz e botão; sem tomada no teto'],
          ['Twist', 'Batente (1 ou 2 folhas)', 'Folha até 2500 mm · máx. 200 kg', 'Aço inox e alumínio, leitura automática de força, não requer batente final'],
          ['Emissor 4020V000 / Recetor 4757V000', 'Comandos rádio', '4 canais / 2 canais', 'Emissor em inox (alcance aprox. 50 m, pilha CR 2032); recetor em caixa PVC'],
        ],
      },
      {
        titulo: 'Comparativo rápido: Genius (Faac Group)',
        colunas: ['Modelo', 'Tipo de portão', 'Capacidade máxima', 'Destaques técnicos'],
        linhas: [
          ['Style Kit', 'Correr residencial', 'Até 500 kg', 'Kit completo com Falcon M5C, placa Sprint 382, recetor, comando e antena'],
          ['Milord Kit', 'Correr residencial', 'Até 500 kg', 'Kit 230 Vac com Sprint 05, fotocélulas Vision, pirilampo e seletor Quick'],
          ['Falcon M14 / M20 / M20 3Ph', 'Correr pesado / industrial', '1400 kg (M14) ou 2000 kg (M20)', 'Corpo em alumínio fundido, fim de curso magnético, 230 V ou 400 V'],
          ['Elite 300 / 400 / 24 V', 'Batente', 'Folha até 4 m · impulso 400 daN', 'Alumínio extrudido, mecânica bronze/aço, versões 24 Vdc para uso intensivo'],
          ['Linear 300 / 400 / 24 V', 'Batente', 'Folha até 4 m · impulso 400 daN', 'Carter em alumínio, irreversível até 2,5 m sem eletrofechadura, versões 24 V'],
          ['Trigon 02 / 02-24', 'Batente em pilares largos', 'Folha até 3 m (2 m sem eletrofechadura)', 'Braço articulado antiesmagamento, fins de curso micrométricos, 230 V ou 24 V'],
        ],
      },
    ],
    imagens: [
      {
        base: '/images/studio/automatismos-portao',
        width: 1344,
        height: 756,
        alt: 'Portão exterior de correr motorizado com cremalheira e automatismo instalado num acesso residencial em granito',
      },
      {
        base: '/images/studio/hero-multipreve',
        width: 1344,
        height: 756,
        alt: 'Porta seccionada residencial automatizada numa moradia contemporânea ao anoitecer',
      },
    ],
    montagemAssistencia:
      'Instalamos o automatismo em portões novos ou existentes, afinamos fins de curso, fotocélulas e comandos rádio, e garantimos reparação e assistência técnica.',
    catalogoIds: [
      'sommer-evo',
      'sommer-sprint',
      'sommer-marathon',
      'sommer-duo-vision',
      'sommer-twist',
      'sommer-emissor-recetor',
      'genius-style-kit',
      'genius-milord-kit',
      'genius-falcon',
      'genius-elite',
      'genius-linear',
      'genius-trigon',
    ],
    faqs: [
      {
        pergunta: 'Não tenho tomada elétrica no teto da garagem. Posso automatizar o portão?',
        resposta:
          'Sim. O modelo Sommer Duo Vision separa a caixa de comando para montagem em parede, permitindo ligar a uma tomada já existente sem instalar tomada no teto.',
      },
      {
        pergunta: 'Que automatismo escolher para um portão de correr muito pesado?',
        resposta:
          'Para portões residenciais até 500 kg existem o Style Kit e o Milord Kit. Para portões pesados ou industriais, a gama Genius Falcon suporta até 1400 kg (M14) ou até 2000 kg (M20 e M20 3Ph).',
      },
      {
        pergunta: 'O meu portão de batente está montado em pilares largos. Que motor se adapta?',
        resposta:
          'O Genius Trigon 02 com braço articulado antiesmagamento foi concebido para situações em que a distância entre a folha e a dobradiça impede o uso de atuadores lineares, sem abrir nichos no pilar.',
      },
      {
        pergunta: 'Qual é a vantagem das versões a 24 V nos motores de batente?',
        resposta:
          'Segundo os catálogos Genius Elite, Linear e Trigon, a alimentação a 24 Vdc é indicada para utilização intensiva, quando há maior frequência de manobras.',
      },
    ],
    relacionados: ['portas-seccionadas', 'grades-e-portas-de-enrolar', 'portas-automaticas-de-vidro'],
  },
};

export const ORDEM_PRODUTOS = [
  'portas-seccionadas',
  'grades-e-portas-de-enrolar',
  'portas-de-seguranca',
  'portas-corta-fogo',
  'portas-automaticas-de-vidro',
  'automatismos',
] as const;
