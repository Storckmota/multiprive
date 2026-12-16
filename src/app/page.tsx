import type { Metadata } from 'next';
import Link from 'next/link';
import { AcordeaoMultipreve } from '@/components/AcordeaoMultipreve';
import { FormularioOrcamento } from '@/components/FormularioOrcamento';
import { HeroVideo } from '@/components/HeroVideo';
import { Picture } from '@/components/Picture';
import { PortaSeccionadaInterativa } from '@/components/PortaSeccionadaInterativa';
import { EMPRESA } from '@/content/empresa';
import { HOME_CONTENT } from '@/content/paginas';
import { ORDEM_PRODUTOS, PRODUTOS } from '@/content/produtos';

export const metadata: Metadata = {
  title: HOME_CONTENT.seo.title,
  description: HOME_CONTENT.seo.description,
  alternates: { canonical: '/' },
};

const CARTOES_DESTAQUE = [
  {
    titulo: 'Portas Seccionadas',
    descricao:
      'Fabrico próprio em painel isolado de 40 mm para moradias, condomínios e pavilhões industriais.',
    href: '/produtos/portas-seccionadas',
    cta: 'Ver linha',
    icone: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="1.5" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="14" x2="21" y2="14" />
      </svg>
    ),
  },
  {
    titulo: 'Grades e Portas de Enrolar',
    descricao:
      'Grades em varão de 8 mm, lâminas microperfuradas, alumínio, térmicas e grades de lagarto.',
    href: '/produtos/grades-e-portas-de-enrolar',
    cta: 'Ver linha',
    icone: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="1.5" />
        <path d="M4 8h16M4 13h16M8 8l4 5 4-5M8 13l4 5 4-5" />
      </svg>
    ),
  },
  {
    titulo: 'Portas de Segurança Dierre',
    descricao:
      'Série ASSO com estrutura monobloco em aço, 4 pernos fixos, Classe 2 e sistema de bloco MIA.',
    href: '/produtos/portas-de-seguranca',
    cta: 'Ver linha',
    icone: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <circle cx="12" cy="11" r="2" />
        <path d="M12 13v3" />
      </svg>
    ),
  },
  {
    titulo: 'Portas Corta-Fogo Ninz',
    descricao:
      'Série PROGET de 1 e 2 folhas nas classes REI 60 e REI 120 com ferragens certificadas CE.',
    href: '/produtos/portas-corta-fogo',
    cta: 'Ver linha',
    icone: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 2c.5 3.5-2 5.5-2 8.5a4 4 0 0 0 8 0c0-3-2-5-2-7 2 1.5 4 4.2 4 7.5a8 8 0 1 1-16 0c0-3.8 2.8-7 8-9z" />
      </svg>
    ),
  },
] as const;

const DIFERENCIAIS_ACORDEAO = [
  {
    titulo: 'Painel isolado de 40 mm sem CFC',
    texto:
      'Nas portas seccionadas de fabrico próprio, cada painel combina duas chapas de aço galvanizado pré-lacado de 0,5 mm, reforço interno de 1 mm e poliuretano expandido de alta densidade (k = 0,40 kcal/m².°C), em conformidade com as normas DIN 4102 e DIN 18164.',
  },
  {
    titulo: 'Estanquicidade perimetral contra chuva, vento e pó',
    texto:
      'Juntas intermédias entre painéis e borrachas superior, inferior e laterais vedam o vão de forma contínua, protegendo garagens residenciais e armazéns contra água, correntes de ar e ruído exterior.',
  },
  {
    titulo: 'Grades de enrolar em varão de 8 mm com reforço inferior',
    texto:
      'Os modelos Concha, Aro e Losango são fabricados em Braga com varão de 8 mm e 8 varões retos inferiores de reforço junto à fechadura bilateral, disponíveis em acabamento galvanizado, lacado ou inox.',
  },
  {
    titulo: 'Portas blindadas Dierre com bloco intercambiável MIA',
    texto:
      'A série ASSO combina folha monobloco em aço eletrozincado, 4 pernos fixos de 12 mm, placa externa ao manganésio e certificação anti-intrusão Classe 2 (ENV 1627), permitindo trocar apenas o segredo sem substituir toda a fechadura.',
  },
  {
    titulo: 'Proteção contra incêndio Ninz PROGET (REI 60 e REI 120)',
    texto:
      'Portas corta-fogo metálicas de 1 e 2 folhas com 60 mm de espessura, ensaiadas segundo UNI 9723 e EN 1634-1, com dobradiças e fechadura certificadas CE e instalação em alvenaria ou a seco.',
  },
  {
    titulo: 'Fabrico, montagem e assistência pela mesma equipa',
    texto:
      'Desde o levantamento em obra até à reparação de molas, cabos, automatismos e portas corta-fogo, todo o acompanhamento é assegurado diretamente pela estrutura técnica da Multipreve em Braga.',
  },
] as const;

const PROCESSO_ACORDEAO = [
  {
    titulo: '1. Análise do pedido e aconselhamento técnico',
    texto:
      'Avaliamos o tipo de espaço (moradia, loja comercial, condomínio ou pavilhão industrial) para indicar a solução adequada em segurança, isolamento, frequência de manobras e acabamento.',
  },
  {
    titulo: '2. Medição no local e orçamento transparente',
    texto:
      'Verificamos dimensões reais do vão, padieira, ombreiras e condições de alvenaria ou alimentação elétrica para apresentar um orçamento claro e ajustado à obra.',
  },
  {
    titulo: '3. Fabrico próprio ou fornecimento de marca europeia',
    texto:
      'Produzimos portas seccionadas, grades de enrolar, portas de enrolar e grades de lagarto em Nogueira, Braga, ou fornecemos sistemas configurados Dierre, Ninz, Geze, Sommer e Genius.',
  },
  {
    titulo: '4. Montagem completa e afinação em obra',
    texto:
      'A nossa equipa instala a estrutura, ferragens, automatismos, fotocélulas e comandos rádio, validando suavidade de movimento, vedação e dispositivos de segurança.',
  },
  {
    titulo: '5. Assistência técnica e manutenção futura',
    texto:
      'Mantemos disponibilidade para reparações, afinações e substituição de componentes em portas seccionadas, basculantes, de fole, corta-fogo e automatismos.',
  },
] as const;

const PILARES_INVESTIMENTO = [
  {
    titulo: 'Fabrico próprio em Braga desde 2001',
    texto:
      '25 anos de atividade em Nogueira, Braga, ajustando cada porta seccionada e grade de segurança às dimensões reais da obra.',
    icone: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 20h20M4 20V10l6-4v4l6-4v14" />
      </svg>
    ),
  },
  {
    titulo: 'Cinco marcas europeias especializadas',
    texto:
      'Trabalhamos com Dierre, Ninz Firedoors, Geze, Sommer e Genius (Faac Group), com documentação técnica completa disponível em PDF.',
    icone: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    titulo: 'Registos IMPIC 106785 PUB e ANPC n.º 378',
    texto:
      'Empresa legalmente habilitada na área da construção e prevenção contra incêndios, aderente ao programa Portugal Sou Eu.',
    icone: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    titulo: 'Montagem e assistência pela mesma equipa',
    texto:
      'Sem intermediários entre quem fabrica ou fornece e quem instala e repara: resposta direta para particulares, empresas e condomínios.',
    icone: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    titulo: 'Da habitação à indústria e ao comércio',
    texto:
      'Soluções completas que cobrem garagens particulares, entradas blindadas, montras comerciais, acessos em vidro e pavilhões industriais.',
    icone: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO FULL-BLEED COM VÍDEO DE FUNDO */}
      <section className="relative bg-[#0B0C0D] text-white min-h-[760px] lg:min-h-[840px] flex items-center overflow-hidden pt-32 pb-36 sm:pt-40 sm:pb-44">
        <HeroVideo />

        <div className="mp-wrap relative z-10">
          <div className="max-w-[740px]">
            <p className="text-[0.9375rem] sm:text-[1rem] text-white/85 font-medium tracking-[0.02em]">
              Multipreve · Braga desde 2001
            </p>
            <div className="w-12 h-[2px] bg-[var(--mp-red)] mt-3 mb-6" />

            <h1 className="text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] leading-[1.06] font-normal text-white">
              {HOME_CONTENT.hero.titulo}
            </h1>

            <p className="mt-5 text-[1.0625rem] sm:text-[1.1875rem] text-white/85 leading-relaxed max-w-[54ch]">
              {HOME_CONTENT.hero.subtitulo}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/contactos#formulario-orcamento" className="mp-btn mp-btn-primary">
                {HOME_CONTENT.hero.ctaPrincipal}
              </Link>
              <a
                href={EMPRESA.telefoneHref}
                className="mp-btn mp-btn-outline-white tabular-nums"
              >
                Ligar · {EMPRESA.telefoneDisplay}
              </a>
            </div>

            <p className="mt-6 text-[0.8125rem] text-white/70 tabular-nums">
              {HOME_CONTENT.hero.notaFactual} · {EMPRESA.telefoneNota}
            </p>
          </div>
        </div>
      </section>

      {/* 2. QUATRO CARTÕES ELEVADOS SOBREPOSTOS À BASE DO HERO */}
      <section aria-label="Principais linhas de produto" className="relative z-20 -mt-20 sm:-mt-24 pb-12 sm:pb-16">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {CARTOES_DESTAQUE.map((item) => (
              <article
                key={item.titulo}
                className="mp-elevated-card relative pt-10 px-6 pb-6 mt-5 lg:mt-0 flex flex-col justify-between border border-black/[0.04]"
              >
                <div
                  className="w-[52px] h-[52px] rounded-xl bg-[var(--mp-red)] text-white flex items-center justify-center absolute -top-6 left-6 shadow-[0_12px_24px_-6px_rgba(210,0,0,0.45)]"
                  aria-hidden="true"
                >
                  {item.icone}
                </div>

                <div>
                  <h2 className="text-[1.25rem] font-medium leading-snug text-[var(--mp-graphite)]">
                    {item.titulo}
                  </h2>
                  <p className="mt-2.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                    {item.descricao}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={item.href}
                    className="mp-btn mp-btn-outline-red w-full text-[0.875rem] min-h-[42px]"
                  >
                    {item.cta} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIFERENCIAIS MULTIPREVE (SPLIT FOTO RETRATO COM MOLDURA OFFSET + ACORDEÃO) */}
      <section className="bg-white py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Fotografia vertical com moldura vermelha fina offset + bloco sólido inferior */}
            <div className="lg:col-span-5 relative px-4 py-4">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-[76%] h-[70%] rounded-3xl border-[1.5px] border-[var(--mp-red)]/85 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[56%] h-[42%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_24px_60px_-18px_rgba(11,12,13,0.3)] aspect-[3/4] bg-[#16181A]">
                <Picture
                  base="/images/studio/seccionada-madeira"
                  width={864}
                  height={1152}
                  alt="Porta seccionada residencial de fabrico Multipreve em acabamento madeira instalada numa moradia em Braga"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Conteúdo + Acordeão técnico */}
            <div className="lg:col-span-7 space-y-6">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>Fabrico Próprio e Marcas Certificadas</span>
              </div>

              <h2 className="text-[2rem] sm:text-[2.625rem] leading-[1.1] font-normal text-[var(--mp-graphite)]">
                Soluções técnicas construídas para durar em Braga e no Norte
              </h2>

              <p className="text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed max-w-[62ch]">
                Produzir diretamente portas seccionadas, grades de enrolar, portas de enrolar e
                grades de lagarto permite ajustar cada equipamento às dimensões reais do vão e
                garantir continuidade em peças e assistência.
              </p>

              <div className="pt-2">
                <AcordeaoMultipreve itens={DIFERENCIAIS_ACORDEAO} abertoInicial={0} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BANNER ARQUITETÓNICO ESCURO DE LARGURA TOTAL */}
      <section className="relative bg-[#0B0C0D] text-white py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Picture
            base="/images/studio/banner-arquitetura"
            width={1344}
            height={756}
            alt="Porta seccionada envidraçada de arquitetura contemporânea ao entardecer"
            fullBleed
            className="block w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0B0C0D]/74" />
        </div>

        <div className="mp-wrap relative z-10 text-center max-w-[820px]">
          <p className="text-[0.875rem] uppercase tracking-[0.12em] font-semibold text-white/80">
            Prevenção · Segurança · Qualidade
          </p>
          <div className="w-12 h-[2px] bg-[var(--mp-red)] mx-auto mt-4 mb-6" />
          <h2 className="text-[2rem] sm:text-[2.875rem] leading-[1.1] font-normal text-white">
            Da proteção de moradias à compartimentação corta-fogo industrial
          </h2>
          <p className="mt-5 text-[1.0625rem] text-white/85 leading-relaxed max-w-[60ch] mx-auto">
            A Multipreve alia 25 anos de experiência em Braga ao rigor técnico das marcas Dierre,
            Ninz Firedoors, Geze, Sommer e Genius, com montagem e assistência asseguradas pela
            mesma equipa.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link href="/contactos#formulario-orcamento" className="mp-btn mp-btn-primary">
              Pedir orçamento
            </Link>
            <Link href="/catalogos" className="mp-btn mp-btn-outline-white">
              Descarregar catálogos (19 PDF)
            </Link>
          </div>
        </div>
      </section>

      {/* 5. AS 6 LINHAS DE PRODUTO COM FOTOGRAFIA ARQUITETÓNICA */}
      <section className="bg-[var(--mp-surface)] py-20 sm:py-28 border-b border-[var(--mp-seam)]">
        <div className="mp-wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </span>
                <span>Catálogo Multipreve</span>
              </div>
              <h2 className="mt-5 text-[2rem] sm:text-[2.625rem] leading-[1.1] font-normal">
                {HOME_CONTENT.linhasProduto.titulo}
              </h2>
              <p className="mt-3 text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
                {HOME_CONTENT.linhasProduto.subtitulo}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/produtos" className="mp-btn mp-btn-secondary">
                {HOME_CONTENT.linhasProduto.acaoTodos}
              </Link>
              <Link href="/catalogos" className="mp-btn mp-btn-primary">
                Catálogos PDF
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ORDEM_PRODUTOS.map((slug) => {
              const prod = PRODUTOS[slug];
              const foto = prod.imagens[0];
              return (
                <Link
                  key={prod.slug}
                  href={`/produtos/${prod.slug}`}
                  className="mp-card-link mp-elevated-card group overflow-hidden flex flex-col justify-between border border-black/[0.04]"
                >
                  <div>
                    {foto && (
                      <div className="mp-card-media relative aspect-[16/10] bg-[#16181A]">
                        <Picture
                          base={foto.base}
                          width={foto.width}
                          height={foto.height}
                          alt={foto.alt}
                          className="block w-full h-full"
                          imgClassName="w-full h-full object-cover"
                        />
                        {prod.fabricoProprio && (
                          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B0C0D]/85 backdrop-blur-sm text-white text-[0.75rem] font-semibold tracking-[0.02em] border border-white/15">
                            Fabrico próprio
                          </span>
                        )}
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-[var(--mp-red)]">
                        {prod.marca}
                      </p>
                      <h3 className="mt-1.5 text-[1.3125rem] font-medium text-[var(--mp-graphite)] group-hover:text-[var(--mp-red)] transition-colors">
                        {prod.nome}
                      </h3>
                      <p className="mt-2.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                        {prod.resumoCurto}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[0.90625rem] font-semibold text-[var(--mp-red)]">
                      Ver especificações <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. COMO TRABALHAMOS (COLAGEM DUPLA DE FOTOGRAFIAS + ACORDEÃO 5 PASSOS) */}
      <section className="bg-white py-20 sm:py-28 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Colagem dupla de fotografias estilo referência */}
            <div className="lg:col-span-6 relative pb-6">
              {/* Bloco vermelho sólido atrás no topo direito */}
              <div
                aria-hidden="true"
                className="absolute top-6 right-0 w-[44%] h-[52%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              {/* Fotografia principal vertical */}
              <div className="relative z-10 ml-6 sm:ml-14 mr-4 sm:mr-6 rounded-3xl overflow-hidden shadow-[0_24px_60px_-18px_rgba(11,12,13,0.28)] aspect-[4/5] max-h-[520px] bg-[#16181A]">
                <Picture
                  base="/images/studio/grades-montra"
                  width={864}
                  height={1152}
                  alt="Grade de enrolar em varão de aço galvanizado instalada na montra de um estabelecimento comercial"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              {/* Segunda fotografia sobreposta em baixo à esquerda */}
              <div className="relative z-20 -mt-28 sm:-mt-36 w-[62%] sm:w-[58%] rounded-2xl overflow-hidden border-[6px] border-white shadow-[0_22px_50px_-12px_rgba(11,12,13,0.32)] aspect-[4/3] bg-[#16181A]">
                <Picture
                  base="/images/studio/enrolar-microperfurada"
                  width={1152}
                  height={864}
                  alt="Porta de enrolar microperfurada em aço antracite com visibilidade noturna da montra"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Coluna direita com processo */}
            <div className="lg:col-span-6 space-y-6">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
                <span>Como Trabalhamos</span>
              </div>

              <h2 className="text-[2rem] sm:text-[2.625rem] leading-[1.1] font-normal">
                Do levantamento em obra à assistência técnica contínua
              </h2>

              <p className="text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
                Cada instalação começa com uma análise rigorosa do vão e termina com o equipamento
                afinado, testado e acompanhado pela equipa Multipreve.
              </p>

              <AcordeaoMultipreve itens={PROCESSO_ACORDEAO} abertoInicial={0} />

              <div className="pt-2">
                <Link href="/contactos#formulario-orcamento" className="mp-btn mp-btn-primary">
                  Pedir orçamento
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SPLIT DE LARGURA TOTAL: FOTOGRAFIA + PAINEL PRETO ARQUITETÓNICO COM EMBLEMAS VERMELHOS */}
      <section className="bg-[#0B0C0D] text-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Fotografia de ponta a ponta à esquerda */}
          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[680px] bg-[#16181A]">
            <Picture
              base="/images/studio/automatismos-portao"
              width={1344}
              height={756}
              alt="Portão exterior de correr automatizado instalado num acesso residencial em granito no Norte de Portugal"
              fullBleed
              className="block w-full h-full"
              imgClassName="w-full h-full object-cover object-center"
            />
          </div>

          {/* Painel preto sólido à direita com 5 pilares */}
          <div className="lg:col-span-6 bg-[#0B0C0D] py-16 sm:py-20 px-6 sm:px-12 lg:pl-16 lg:pr-14 xl:pr-20 flex flex-col justify-center">
            <h2 className="text-[1.875rem] sm:text-[2.5rem] leading-[1.12] font-normal text-white">
              Escolher a Multipreve é{' '}
              <span className="text-[var(--mp-red)] font-medium">investir em:</span>
            </h2>

            <ul className="mt-10 space-y-7">
              {PILARES_INVESTIMENTO.map((pilar) => (
                <li key={pilar.titulo} className="flex items-start gap-5 relative">
                  <div
                    className="w-[52px] h-[52px] rounded-full bg-[var(--mp-red)] text-white flex items-center justify-center shrink-0 ring-[5px] ring-[#0B0C0D] shadow-[0_10px_24px_-6px_rgba(210,0,0,0.45)] lg:-ml-[90px]"
                    aria-hidden="true"
                  >
                    {pilar.icone}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[1.125rem] font-medium text-white leading-snug">
                      {pilar.titulo}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] text-white/75 leading-relaxed">
                      {pilar.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3.5">
              <Link href="/empresa" className="mp-btn mp-btn-primary">
                Conhecer a empresa
              </Link>
              <Link href="/servicos" className="mp-btn mp-btn-outline-white">
                Ver todos os serviços
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ASSISTÊNCIA TÉCNICA & CONDOMÍNIOS (COLAGEM DUPLA + DESTAQUE) */}
      <section className="bg-white py-20 sm:py-28 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Colagem dupla de fotografias industriais/comerciais */}
            <div className="lg:col-span-6 relative pb-6">
              <div
                aria-hidden="true"
                className="absolute top-10 left-0 w-[34%] h-[58%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 ml-6 sm:ml-10 rounded-3xl overflow-hidden shadow-[0_24px_60px_-18px_rgba(11,12,13,0.28)] aspect-[16/11] bg-[#16181A]">
                <Picture
                  base="/images/studio/seccionada-industrial"
                  width={1344}
                  height={756}
                  alt="Portas seccionadas industriais com visores e porta de serviço integrada assistidas pela Multipreve"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-20 -mt-16 sm:-mt-24 ml-auto mr-2 sm:mr-6 w-[58%] rounded-2xl overflow-hidden border-[6px] border-white shadow-[0_22px_50px_-12px_rgba(11,12,13,0.3)] aspect-[4/3] bg-[#16181A]">
                <Picture
                  base="/images/studio/grade-lagarto"
                  width={1152}
                  height={864}
                  alt="Grade de lagarto em aço galvanizado aplicada numa frente comercial"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Texto assistência */}
            <div className="lg:col-span-6 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                </span>
                <span>Assistência Técnica em Braga</span>
              </div>

              <h2 className="text-[2rem] sm:text-[2.625rem] leading-[1.1] font-normal">
                {HOME_CONTENT.assistencia.titulo}
              </h2>

              <p className="text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
                {HOME_CONTENT.assistencia.descricao}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {HOME_CONTENT.assistencia.tipos.map((tipo) => (
                  <li
                    key={tipo}
                    className="flex items-start gap-2.5 text-[0.9375rem] font-medium text-[var(--mp-graphite)] bg-[var(--mp-surface)] rounded-xl px-4 py-3 border border-[var(--mp-seam)]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--mp-red)] mt-2 shrink-0" aria-hidden="true" />
                    <span>{tipo}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <Link href={HOME_CONTENT.assistencia.href} className="mp-btn mp-btn-primary">
                  {HOME_CONTENT.assistencia.cta}
                </Link>
                <a href={EMPRESA.telefoneHref} className="mp-btn mp-btn-dark tabular-nums">
                  Ligar · {EMPRESA.telefoneDisplay}
                </a>
              </div>
              <p className="text-[0.8125rem] text-[var(--mp-muted)]">{EMPRESA.telefoneNota}.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SIMULADOR DE CORES RAL + PEDIDO DE ORÇAMENTO */}
      <section
        id="orcamento"
        className="bg-[var(--mp-surface)] border-t border-[var(--mp-seam)] py-20 sm:py-28"
      >
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <span>Orçamento Direto</span>
              </div>

              <h2 className="text-[2rem] sm:text-[2.625rem] leading-[1.1] font-normal">
                {HOME_CONTENT.orcamento.titulo}
              </h2>

              <p className="text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed max-w-[54ch]">
                {HOME_CONTENT.orcamento.descricao}
              </p>

              {/* Simulador interativo das 8 cores RAL e madeira ligado ao formulário */}
              <div className="pt-2">
                <PortaSeccionadaInterativa variant="hero" />
              </div>

              <div className="bg-white rounded-2xl border border-[var(--mp-seam)] p-6 space-y-2.5 text-[0.9375rem]">
                <p className="font-semibold text-[var(--mp-graphite)]">{EMPRESA.denominacao}</p>
                <p className="text-[var(--mp-muted)]">{EMPRESA.moradaCompleta}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-1">
                  <a
                    href={EMPRESA.telefoneHref}
                    className="font-semibold text-[var(--mp-red)] hover:text-[var(--mp-red-hover)] tabular-nums"
                  >
                    Tel. {EMPRESA.telefoneDisplay}
                  </a>
                  <a
                    href={EMPRESA.emailHref}
                    className="font-semibold text-[var(--mp-graphite)] hover:text-[var(--mp-red)]"
                  >
                    {EMPRESA.email}
                  </a>
                </div>
                <p className="text-[0.8125rem] text-[var(--mp-muted)]">
                  {EMPRESA.telefoneNota} · Fax {EMPRESA.faxDisplay}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FormularioOrcamento compacto />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
