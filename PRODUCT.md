# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router), TypeScript, Tailwind CSS. Páginas geradas estaticamente em compilação (`force-static`), rota de servidor dedicada (`/api/orcamento`) para envio real do pedido de orçamento por SMTP ou Resend, e redirecionamentos 301 em `next.config.ts`. Fonte variável `Archivo` auto-hospedada em `public/fonts/`.

## Users

1. **Particulares (proprietários de moradias e apartamentos em Braga e arredores):** precisam de reforçar a entrada de casa (porta de segurança Dierre), instalar ou substituir a porta da garagem (porta seccionada e automatismo) ou reparar rapidamente uma porta de garagem avariada.
2. **Comerciantes e empresas (lojas, ourivesarias, armazéns, indústria):** precisam de fechar montras (grades de enrolar, portas microperfuradas, grades de lagarto), equipar cais e naves industriais (portas seccionadas industriais até 7500 × 6000 mm, portas de enrolar térmicas, automatismos) e cumprir requisitos de compartimentação corta-fogo (portas Ninz e material contra incêndio).
3. **Administrações de condomínios:** precisam de assistência técnica fiável e célere em portas de garagem (seccionadas, basculantes, de fole) e portas corta-fogo das zonas comuns.
4. **Arquitetos, engenheiros e construtores:** procuram especificações técnicas fiáveis, dimensões de padieira/ombreira, acabamentos RAL, classes de resistência verificadas e catálogos PDF descarregáveis para especificar em obra.

## Product Purpose

Apresentar de forma clara, técnica e rigorosa os produtos de fabrico próprio, as marcas representadas, a montagem e a assistência técnica da **Multipreve – Prevenção e Segurança, Lda**, levando cada visitante ao produto certo, ao catálogo técnico correspondente ou ao pedido de orçamento/contacto telefónico direto.

O sucesso mede-se pela clareza imediata na identificação do produto adequado à situação do cliente, pelo acesso direto ao telefone (`253 687 060`) e aos catálogos PDF, e pela submissão funcional de pedidos de orçamento pré-contextualizados por produto e cor.

## Positioning

A Multipreve une **fabrico próprio em Braga** (portas seccionadas residenciais e industriais, grades de enrolar, portas de enrolar e grades de lagarto) com **marcas europeias de referência** (Dierre, Geze, Ninz, Sommer e Genius / Faac Group), assegurando comercialização, montagem e assistência técnica na mesma empresa — em atividade desde 2001, com registos IMPIC 106785 PUB, ANPC n.º 378 e adesão "Portugal Sou Eu".

## Operating Context

- Visitas frequentes por telemóvel em situações urgentes (ex.: portão de garagem bloqueado ou avariado), exigindo contacto telefónico imediato e barra inferior fixa no ecrã móvel sem obstruir conteúdo.
- Consultas técnicas em computador por administradores de condomínio, comerciantes e projetistas à procura de medidas, fichas técnicas em PDF e envio de pedido de orçamento com especificações claras.
- Ambiente claro, objetivo e sem artifícios: serve igualmente bem a quem tem uma porta avariada e a um arquiteto a comparar painéis e ferragens.

## Capabilities and Constraints

- **Idioma obrigatório no site:** Português de Portugal (`pt-PT`) conforme o Acordo Ortográfico em vigor.
- **Zero invenção de dados:** apenas os factos confirmados no briefing e nos catálogos PDF oficiais. Sem preços, horários, WhatsApp, prazos de resposta, garantias, testemunhos ou estatísticas comerciais. Tudo o que faltar fica documentado em `PENDENCIAS.md`.
- **Integridade visual das fotografias:** nunca ampliar imagens acima da resolução real; zero fotos geradas por IA; desenhos técnicos em SVG quando não existe fotografia de alta resolução limpa (Geze, automatismos, padrões de grades concha/aro/losango e porta seccionada interativa).
- **Formulário honesto:** validação cliente e servidor, proteção anti-spam (campo oculto + limite de pedidos), pré-preenchimento por parâmetros de URL (`?produto=...&cor=...`) e nunca apresentar confirmação de envio se o e-mail não saiu efetivamente.
- **Privacidade e legislação portuguesa:** sem cookies nem analytics (sem banner intrusivo), mapa carregado apenas após clique, link para o Livro de Reclamações (`https://www.livroreclamacoes.pt/`), dados societários obrigatórios no rodapé e nota "Chamada para a rede fixa nacional" junto ao telefone.

## Brand Commitments

- **Denominação:** Multipreve – Prevenção e Segurança, Lda
- **Fundação:** 2001, em Braga (25 anos em 2026)
- **Morada:** Rua 5 de Outubro, Lote 5, Nogueira, 4715-238 Braga (41.532491, -8.418167)
- **Contactos:** Telefone `253 687 060` (`tel:+351253687060`) · Fax `253 687 062` · E-mail `geral@multipreve.pt`
- **Dados legais:** NIPC 505 674 629 · C.R.C. de Braga · Capital social 20.000 €
- **Registos:** IMPIC 106785 PUB · ANPC n.º 378 · Aderente "Portugal Sou Eu"
- **Logotipo:** ficheiro original `multipreve-logo.gif` (150 × 64 px) isolado num componente único (`<BrandLogo />`), sem redesenhar, recolorir nem ampliar acima do tamanho original.
- **Direção visual vinculativa:** tema claro neutro (`#FFFFFF` / `#F2F3F4`), vermelho Multipreve (`#D20000`), cinza do logotipo (`#696663`), grafite (`#26282A`), fonte variável `Archivo` auto-hospedada, cantos de 2 px, juntas horizontais finas inspiradas nos painéis mecânicos, e peça central interativa da porta seccionada (5 painéis, 8 acabamentos reais RAL/madeira, abertura/fecho motorizado).

## Evidence on Hand

- Site atual recolhido (`index.html`, `index1.html`) e 19 catálogos PDF oficiais hospedados em `public/catalogos/`.
- 16 fotografias reais de produto extraídas em alta resolução dos catálogos Dierre (`asso.pdf`), Portas Seccionadas (`psec.pdf`), Grades e Portas de Enrolar (`grades.pdf`, `gs.pdf`) e Ninz (`cf.pdf`), convertidas para AVIF e WebP em `public/images/`.
- Ausências confirmadas (não fabricar, registar em `PENDENCIAS.md`): logotipo em vetor (SVG/PDF), fotografias de obras próprias executadas em Braga, horário de funcionamento, telemóvel/WhatsApp, confirmação de validade atual dos registos, atualização dos catálogos antigos (2014–2015) e autorização formal para uso das imagens das marcas representadas.

## Product Principles

1. **Precisão mecânica em cada detalhe:** grelha alinhada, juntas finas, superfícies planas e movimento com física controlada — sem ruído decorativo.
2. **Rigor factual absoluto:** cada especificação técnica publicada corresponde diretamente aos catálogos ou aos dados oficiais da empresa.
3. **Acesso rápido por situação real:** quem entra sem saber o nome técnico do produto encontra caminho imediato (proteger a casa, fechar a loja, equipar armazém/garagem, reparar uma porta).
4. **Destaque claro ao fabrico próprio:** portas seccionadas e grades/portas de enrolar lideram a hierarquia visual.
5. **Desempenho e acessibilidade nativos:** HTML estático completo, imagens dimensionadas, contraste WCAG AA e ergonomia cuidada em telemóvel.

## Mapa de Páginas

| Rota | Propósito | Peça visual principal |
|---|---|---|
| `/` | Home: proposta de valor, 4 situações, 6 linhas com hierarquia, fabrico próprio, assistência a condomínios, empresa/registos e formulário | Porta seccionada interativa (hero) + fotos reais de produto |
| `/produtos` | Índice das 6 linhas + guia rápido por necessidade | Fotos reais de produto + SVGs técnicos (Geze / Automatismos) |
| `/produtos/portas-de-seguranca` | Dierre série ASSO, estrutura monobloco, bloco MIA, revestimentos e tabela técnica | Fotos Dierre em alta resolução (exterior, fechadura, pernos, interior) |
| `/produtos/portas-seccionadas` | Fabrico próprio residencial e industrial, painel 40 mm, RAL, montagens | Porta seccionada interativa em formato ampliado + fotos residencial/industrial/visores |
| `/produtos/portas-automaticas-de-vidro` | Sistemas Geze para entradas comerciais, vidro e acessibilidade | Desenho técnico arquitetónico SVG de porta automática de correr em vidro |
| `/produtos/grades-e-portas-de-enrolar` | Fabrico próprio: grades de enrolar (varão 8 mm), portas fechadas/microperfuradas/alumínio/térmicas, grades de lagarto | Comparador vetorial SVG dos 3 padrões (Concha, Aro, Losango) + 5 fotos reais |
| `/produtos/portas-corta-fogo` | Ninz PROGET (REI 60 e REI 120 lidos no catálogo), folha 60 mm, ferragens CE e óculos | Foto arquitetónica Ninz PROGET + tabela técnica verificada |
| `/produtos/automatismos` | Sommer e Genius (Faac Group) para garagem e portões exteriores | Diagramas técnicos SVG (teto, batente, correr) + tabelas por modelo e PDFs |
| `/servicos` | Comercialização, montagem própria, assistência e material contra incêndio | Fotos reais associadas a Prevenção, Segurança e Qualidade |
| `/assistencia-tecnica` | Reparações de portas seccionadas, basculantes, de fole e corta-fogo; foco em particulares e condomínios | Foto real de porta seccionada industrial + contacto telefónico prioritário |
| `/catalogos` | Biblioteca completa dos 19 PDFs agrupados por marca com tamanho real | Lista técnica organizada por marca e categoria |
| `/empresa` | História desde 2001, áreas de atuação, registos oficiais e marcas representadas | Foto real Dierre + quadro de registos e dados societários |
| `/contactos` | Formulário completo com pré-preenchimento por URL, contactos e mapa sob clique | Formulário de orçamento + mapa sob pedido |
| `/politica-de-privacidade` | Informação RGPD clara para dados submetidos no formulário | Documento estruturado de leitura fácil |
| `404` | Recuperação imediata com atalhos para as 6 linhas e contactos | Lista direta de destinos úteis |

## Accessibility & Inclusion

Conformidade WCAG 2.1 AA, `lang="pt-PT"`, navegação integral por teclado com anel de foco visível, suporte a `prefers-reduced-motion` (mantendo transições de estado claras sem deslocamentos excessivos), alvos táteis mínimos de 44 × 44 px no telemóvel e textos alternativos descritivos em todas as imagens e SVGs informativos.
