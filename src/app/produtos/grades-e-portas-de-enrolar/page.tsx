import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { ComparadorPadroesGrades } from '@/components/DesenhosTecnicos';
import { Picture } from '@/components/Picture';
import { BlocosComunsProduto, ProductJsonLd } from '@/components/SecaoProdutoPartilhada';
import { PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

const produto = PRODUTOS['grades-e-portas-de-enrolar'];

export const metadata: Metadata = {
  title: produto.metaTitle,
  description: produto.metaDescription,
  alternates: { canonical: `/produtos/${produto.slug}` },
};

export default function GradesPortasEnrolarPage() {
  return (
    <>
      <ProductJsonLd produto={produto} />

      <BannerPagina
        etiqueta={produto.marca}
        titulo={produto.nome}
        subtitulo={produto.introducao}
        imagemBase="/images/studio/enrolar-microperfurada"
        imagemWidth={1152}
        imagemHeight={864}
        imagemAlt={produto.imagens[1].alt}
        breadcrumb={[
          { label: 'Início', href: '/' },
          { label: 'Produtos', href: '/produtos' },
          { label: produto.nome },
        ]}
        ctaHref={`/contactos?produto=${produto.slug}#formulario-orcamento`}
        ctaLabel="Pedir orçamento"
      />

      {/* Apresentação com foto retrato em montra comercial */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="4" y="3" width="16" height="18" rx="1.5" />
                    <path d="M4 9h16M4 15h16" />
                  </svg>
                </span>
                <span>Varão de 8 mm · Fabrico Próprio</span>
              </div>
              <h2 className="text-[1.875rem] sm:text-[2.375rem] leading-[1.12] font-normal">
                Proteção mecânica à medida para montras, armazéns e habitações
              </h2>
              <div className="space-y-4">
                {produto.oQueE.map((p) => (
                  <p key={p} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed mp-measure">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative px-4 py-4">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-[75%] h-[68%] rounded-3xl border-[1.5px] border-[var(--mp-red)]/85 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[52%] h-[40%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] bg-[#16181A]">
                <Picture
                  base={produto.imagens[0].base}
                  width={produto.imagens[0].width}
                  height={produto.imagens[0].height}
                  alt={produto.imagens[0].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparador técnico dos três padrões de grades (Concha, Aro, Losango) */}
      <section className="bg-[var(--mp-surface)] border-b border-[var(--mp-seam)] py-16 sm:py-20">
        <div className="mp-wrap">
          <div className="max-w-[66ch] mb-8">
            <h2 className="text-[1.75rem] sm:text-[2.125rem] leading-tight font-normal">
              Três padrões de grades de enrolar em varão de 8 mm
            </h2>
            <p className="mt-2.5 text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
              Todos os modelos incluem 8 varões retos de reforço na base junto à fechadura bilateral
              e podem ser fornecidos em acabamento galvanizado, lacado ou inox.
            </p>
          </div>
          <ComparadorPadroesGrades />
        </div>
      </section>

      {/* Galeria: Portas microperfuradas e Grades de lagarto */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-20">
        <div className="mp-wrap space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <article className="mp-elevated-card overflow-hidden border border-black/[0.04]">
              <div className="aspect-[4/3] bg-[#16181A]">
                <Picture
                  base={produto.imagens[1].base}
                  width={produto.imagens[1].width}
                  height={produto.imagens[1].height}
                  alt={produto.imagens[1].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-[var(--mp-red)]">
                  Portas de Enrolar
                </p>
                <h3 className="mt-1.5 text-[1.25rem] font-medium">
                  Microperfuradas, lâmina fechada, alumínio e térmicas
                </h3>
                <p className="mt-2 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                  A lâmina microperfurada mantém a montra visível à noite; as versões fechada
                  (plana 0,8 mm / curva 0,7 mm), 100% alumínio e térmica cobrem vãos até 6 × 5 m
                  com automatização central ou lateral.
                </p>
              </div>
            </article>

            <article className="mp-elevated-card overflow-hidden border border-black/[0.04]">
              <div className="aspect-[4/3] bg-[#16181A]">
                <Picture
                  base={produto.imagens[2].base}
                  width={produto.imagens[2].width}
                  height={produto.imagens[2].height}
                  alt={produto.imagens[2].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-[var(--mp-red)]">
                  Recolha Lateral
                </p>
                <h3 className="mt-1.5 text-[1.25rem] font-medium">Grades de lagarto</h3>
                <p className="mt-2 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                  Fabricadas em perfis de aço galvanizado e lacadas na cor pretendida. Deslizam
                  sobre rolamentos de esferas (superiores ou inferiores) com opção de calha de girar
                  ou de levantar.
                </p>
              </div>
            </article>
          </div>

          {/* Aplicações e opções */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-[1.625rem] leading-tight font-normal">Onde se aplicam</h2>
              <div className="w-10 h-[2px] bg-[var(--mp-red)]" />
              <div className="space-y-4 pt-2">
                {produto.aplicacoes.map((ap) => (
                  <div key={ap.titulo} className="border-t border-[var(--mp-seam)] pt-4">
                    <h3 className="text-[1.0625rem] font-semibold">{ap.titulo}</h3>
                    <p className="mt-1 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                      {ap.detalhe}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {produto.opcoes.map((grupo) => (
                <div
                  key={grupo.titulo}
                  className="bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-2xl p-5"
                >
                  <h3 className="text-[1.0625rem] font-semibold pb-3 border-b border-[var(--mp-seam-strong)]">
                    {grupo.titulo}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-[0.9375rem] text-[var(--mp-ink)]">
                    {grupo.itens.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--mp-red)] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BlocosComunsProduto produto={produto} />
    </>
  );
}
