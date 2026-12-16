import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { PortaSeccionadaInterativa } from '@/components/PortaSeccionadaInterativa';
import { BlocosComunsProduto, ProductJsonLd } from '@/components/SecaoProdutoPartilhada';
import { PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

const produto = PRODUTOS['portas-seccionadas'];

export const metadata: Metadata = {
  title: produto.metaTitle,
  description: produto.metaDescription,
  alternates: { canonical: `/produtos/${produto.slug}` },
};

export default function PortasSeccionadasPage() {
  return (
    <>
      <ProductJsonLd produto={produto} />

      <BannerPagina
        etiqueta={produto.marca}
        titulo={produto.nome}
        subtitulo={produto.introducao}
        imagemBase="/images/studio/hero-multipreve"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt={produto.imagens[0].alt}
        breadcrumb={[
          { label: 'Início', href: '/' },
          { label: 'Produtos', href: '/produtos' },
          { label: produto.nome },
        ]}
        ctaHref={`/contactos?produto=${produto.slug}#formulario-orcamento`}
        ctaLabel="Pedir orçamento"
      />

      {/* Apresentação técnica + fotografia vertical destacada */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="4" width="18" height="16" rx="1.5" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="14" x2="21" y2="14" />
                  </svg>
                </span>
                <span>Painel Isolado de 40 mm</span>
              </div>
              <h2 className="text-[1.875rem] sm:text-[2.375rem] leading-[1.12] font-normal">
                Isolamento térmico, vedação perimetral e abertura vertical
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
                  base={produto.imagens[1].base}
                  width={produto.imagens[1].width}
                  height={produto.imagens[1].height}
                  alt={produto.imagens[1].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulador interativo das 8 cores RAL e madeira */}
      <section className="bg-[var(--mp-surface)] border-b border-[var(--mp-seam)] py-16 sm:py-20">
        <div className="mp-wrap">
          <div className="max-w-[66ch] mb-8">
            <h2 className="text-[1.75rem] sm:text-[2.25rem] leading-tight font-normal">
              Simule os 8 acabamentos de série
            </h2>
            <p className="mt-2.5 text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
              Escolha entre as seis referências RAL e dois acabamentos em imitação de madeira, e
              teste a abertura vertical da porta seccionada.
            </p>
          </div>
          <PortaSeccionadaInterativa variant="large" />
        </div>
      </section>

      {/* Galeria arquitetónica: Residencial, Industrial e Envidraçada */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-20">
        <div className="mp-wrap space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <article className="mp-elevated-card overflow-hidden border border-black/[0.04]">
              <div className="aspect-[16/10] bg-[#16181A]">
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
                  Versão Industrial · Modelo Tejo
                </p>
                <h3 className="mt-1.5 text-[1.25rem] font-medium">
                  Grandes dimensões até 7500 × 6000 mm
                </h3>
                <p className="mt-2 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                  Painel liso de 40 mm com opção de porta de serviço integrada (800 × 2000 mm),
                  visores em policarbonato, ventiladores e dispositivos para-quedas de cabo e mola.
                </p>
              </div>
            </article>

            <article className="mp-elevated-card overflow-hidden border border-black/[0.04]">
              <div className="aspect-[16/10] bg-[#16181A]">
                <Picture
                  base={produto.imagens[3].base}
                  width={produto.imagens[3].width}
                  height={produto.imagens[3].height}
                  alt={produto.imagens[3].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-[var(--mp-red)]">
                  Luz Natural · Modelo Minho e Residenciais
                </p>
                <h3 className="mt-1.5 text-[1.25rem] font-medium">
                  Painéis em alumínio envidraçados ou visores
                </h3>
                <p className="mt-2 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                  Integração limpa em fachadas contemporâneas com envidraçamento em acrílico ou
                  visores em policarbonato (simples, meia-lua ou com cruz).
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
