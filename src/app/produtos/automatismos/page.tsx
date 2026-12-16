import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { BlocosComunsProduto, ProductJsonLd } from '@/components/SecaoProdutoPartilhada';
import { PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

const produto = PRODUTOS.automatismos;

export const metadata: Metadata = {
  title: produto.metaTitle,
  description: produto.metaDescription,
  alternates: { canonical: `/produtos/${produto.slug}` },
};

export default function AutomatismosPage() {
  return (
    <>
      <ProductJsonLd produto={produto} />

      <BannerPagina
        etiqueta={produto.marca}
        titulo={produto.nome}
        subtitulo={produto.introducao}
        imagemBase="/images/studio/automatismos-portao"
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

      {/* Apresentação com dupla fotografia arquitetónica (Correr + Garagem) */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
                <span>Sommer · Genius (Faac Group)</span>
              </div>
              <h2 className="text-[1.875rem] sm:text-[2.375rem] leading-[1.12] font-normal">
                Motores dimensionados para garagens, correr e batente até 2000 kg
              </h2>
              <div className="space-y-4">
                {produto.oQueE.map((p) => (
                  <p key={p} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative pb-6">
              <div
                aria-hidden="true"
                className="absolute top-6 right-0 w-[44%] h-[50%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 mr-4 rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] bg-[#16181A]">
                <Picture
                  base={produto.imagens[0].base}
                  width={produto.imagens[0].width}
                  height={produto.imagens[0].height}
                  alt={produto.imagens[0].alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-20 -mt-16 ml-auto mr-2 w-[62%] rounded-2xl overflow-hidden border-[6px] border-white shadow-2xl aspect-[16/10] bg-[#16181A]">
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

          {/* Aplicações e gamas */}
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
