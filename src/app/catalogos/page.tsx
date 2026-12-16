import type { Metadata } from 'next';
import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { CATALOGOS, GRUPOS_CATALOGOS } from '@/content/catalogos';
import { CATALOGOS_PAGE_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: CATALOGOS_PAGE_CONTENT.seo.title,
  description: CATALOGOS_PAGE_CONTENT.seo.description,
  alternates: { canonical: '/catalogos' },
};

export default function CatalogosPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Documentação Oficial · 19 Ficheiros PDF"
        titulo={CATALOGOS_PAGE_CONTENT.titulo}
        subtitulo={CATALOGOS_PAGE_CONTENT.introducao}
        imagemBase="/images/studio/banner-arquitetura"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Catálogos técnicos Multipreve e marcas representadas"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Catálogos' }]}
      />

      {/* Barra de atalhos por marca */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-5">
        <div className="mp-wrap flex flex-wrap items-center gap-2.5">
          <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[var(--mp-muted)] mr-2">
            Saltar para marca:
          </span>
          {GRUPOS_CATALOGOS.map((grupo) => (
            <a
              key={grupo.marca}
              href={`#marca-${grupo.marca.toLowerCase()}`}
              className="px-4 py-2 min-h-[40px] inline-flex items-center border border-[var(--mp-seam-strong)] rounded-full text-[0.875rem] font-semibold text-[var(--mp-graphite)] hover:border-[var(--mp-red)] hover:text-[var(--mp-red)] transition-colors duration-150"
            >
              {grupo.marca}
            </a>
          ))}
        </div>
      </section>

      {/* Lista completa de 19 PDFs agrupados por marca */}
      <section className="bg-[var(--mp-surface)] py-14 sm:py-20">
        <div className="mp-wrap space-y-12">
          {GRUPOS_CATALOGOS.map((grupo) => {
            const lista = CATALOGOS.filter((c) => c.marca === grupo.marca);
            return (
              <div
                key={grupo.marca}
                id={`marca-${grupo.marca.toLowerCase()}`}
                className="scroll-mt-28"
              >
                <div className="pb-4 border-b border-[var(--mp-seam-strong)] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2 className="text-[1.625rem] sm:text-[1.875rem] leading-tight font-normal">
                      {grupo.titulo}
                    </h2>
                    <p className="mt-1 text-[0.96875rem] text-[var(--mp-muted)]">{grupo.nota}</p>
                  </div>
                  <span className="text-[0.875rem] font-semibold text-[var(--mp-red)] tabular-nums shrink-0">
                    {lista.length} {lista.length === 1 ? 'documento' : 'documentos'}
                  </span>
                </div>

                <ul className="mt-5 bg-white border border-[var(--mp-seam)] rounded-2xl overflow-hidden divide-y divide-[var(--mp-seam)] shadow-[0_12px_32px_-16px_rgba(11,12,13,0.08)]">
                  {lista.map((cat) => (
                    <li
                      key={cat.id}
                      className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--mp-surface)]/45 transition-colors"
                    >
                      <div className="min-w-0">
                        <h3 className="text-[1.0625rem] font-semibold text-[var(--mp-graphite)]">
                          {cat.titulo}
                        </h3>
                        <p className="mt-1 text-[0.9375rem] text-[var(--mp-muted)] leading-snug max-w-[66ch]">
                          {cat.descricao}
                          {cat.idiomaNota ? ` · ${cat.idiomaNota}.` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <Link
                          href={`/produtos/${cat.produtoSlug}`}
                          className="text-[0.875rem] font-medium text-[var(--mp-muted)] hover:text-[var(--mp-graphite)] underline underline-offset-4"
                        >
                          Ver produto
                        </Link>
                        <a
                          href={cat.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mp-btn mp-btn-outline-red text-[0.875rem] tabular-nums"
                        >
                          Descarregar PDF ({cat.tamanho})
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
