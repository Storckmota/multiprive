import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { BlocosComunsProduto, ProductJsonLd } from '@/components/SecaoProdutoPartilhada';
import { PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

const produto = PRODUTOS['portas-de-seguranca'];

export const metadata: Metadata = {
  title: produto.metaTitle,
  description: produto.metaDescription,
  alternates: { canonical: `/produtos/${produto.slug}` },
};

export default function PortasSegurancaPage() {
  return (
    <>
      <ProductJsonLd produto={produto} />

      <BannerPagina
        etiqueta={produto.marca}
        titulo={produto.nome}
        subtitulo={produto.introducao}
        imagemBase="/images/studio/dierre-fechadura"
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

      {/* Apresentação com colagem dupla Dierre */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative pb-6">
              <div
                aria-hidden="true"
                className="absolute top-6 right-0 w-[44%] h-[50%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 ml-6 sm:ml-12 mr-4 rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-h-[540px] bg-[#16181A]">
                <Picture
                  base={produto.imagens[0].base}
                  width={produto.imagens[0].width}
                  height={produto.imagens[0].height}
                  alt={produto.imagens[0].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-20 -mt-28 sm:-mt-32 w-[60%] rounded-2xl overflow-hidden border-[6px] border-white shadow-2xl aspect-[4/3] bg-[#16181A]">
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

            <div className="lg:col-span-6 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>Classe 2 Anti-Intrusão · ENV 1627</span>
              </div>
              <h2 className="text-[1.875rem] sm:text-[2.375rem] leading-[1.12] font-normal">
                Estrutura monobloco em aço com acabamento em madeira
              </h2>
              <div className="space-y-4">
                {produto.oQueE.map((p) => (
                  <p key={p} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Aplicações e opções */}
          <div className="mt-16 pt-12 border-t border-[var(--mp-seam)] grid grid-cols-1 lg:grid-cols-12 gap-8">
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
