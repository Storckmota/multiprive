import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { BlocosComunsProduto, ProductJsonLd } from '@/components/SecaoProdutoPartilhada';
import { PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

const produto = PRODUTOS['portas-automaticas-de-vidro'];

export const metadata: Metadata = {
  title: produto.metaTitle,
  description: produto.metaDescription,
  alternates: { canonical: `/produtos/${produto.slug}` },
};

export default function PortasAutomaticasVidroPage() {
  return (
    <>
      <ProductJsonLd produto={produto} />

      <BannerPagina
        etiqueta={produto.marca}
        titulo={produto.nome}
        subtitulo={produto.introducao}
        imagemBase="/images/studio/geze-porta-vidro"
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

      {/* Apresentação Geze com fotografia arquitetónica real */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="12" y1="3" x2="12" y2="21" />
                  </svg>
                </span>
                <span>Engenharia Alemã Geze</span>
              </div>
              <h2 className="text-[1.875rem] sm:text-[2.375rem] leading-[1.12] font-normal">
                Acessos envidraçados silenciosos e controlo de fecho
              </h2>
              <div className="space-y-4">
                {produto.oQueE.map((p) => (
                  <p key={p} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative px-4 py-4">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-[68%] h-[62%] rounded-3xl border-[1.5px] border-[var(--mp-red)]/85 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[48%] h-[42%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] bg-[#16181A]">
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

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {produto.opcoes.map((grupo) => (
                <div
                  key={grupo.titulo}
                  className="bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-2xl p-6"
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
