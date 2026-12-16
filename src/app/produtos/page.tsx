import type { Metadata } from 'next';
import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { EMPRESA } from '@/content/empresa';
import { ORDEM_PRODUTOS, PRODUTOS } from '@/content/produtos';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Produtos | Portas Seccionadas, Grades, Dierre, Ninz, Geze e Automatismos | Multipreve',
  description:
    'Explore as 6 linhas de produto da Multipreve em Braga: portas seccionadas, grades e portas de enrolar, portas de segurança Dierre, corta-fogo Ninz, vidro Geze e automatismos Sommer e Genius.',
  alternates: { canonical: '/produtos' },
};

export default function ProdutosPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Catálogo Multipreve · 6 Linhas de Produto"
        titulo="Da habitação à indústria e ao comércio."
        subtitulo="Combinamos fabrico próprio em Braga (portas seccionadas, grades de enrolar, portas de enrolar e grades de lagarto) com cinco marcas europeias especializadas."
        imagemBase="/images/studio/banner-arquitetura"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Porta seccionada contemporânea em alumínio e vidro"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Produtos' }]}
        ctaHref="/contactos#formulario-orcamento"
        ctaLabel="Pedir orçamento"
      />

      {/* Grelha fotográfica completa das 6 linhas */}
      <section className="bg-[var(--mp-surface)] py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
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
                          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B0C0D]/85 backdrop-blur-sm text-white text-[0.75rem] font-semibold border border-white/15">
                            Fabrico próprio
                          </span>
                        )}
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-[var(--mp-red)]">
                        {prod.marca}
                      </p>
                      <h2 className="mt-1.5 text-[1.375rem] font-medium text-[var(--mp-graphite)] group-hover:text-[var(--mp-red)] transition-colors">
                        {prod.nome}
                      </h2>
                      <p className="mt-2.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                        {prod.resumoCurto}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-1 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[0.90625rem] font-semibold text-[var(--mp-red)]">
                      Ver especificações <span aria-hidden="true">→</span>
                    </span>
                    <span className="text-[0.8125rem] text-[var(--mp-muted)] tabular-nums">
                      {prod.catalogoIds.length} {prod.catalogoIds.length === 1 ? 'PDF' : 'PDFs'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Faixa de apoio técnico e catálogos */}
          <div className="mt-14 bg-[#0B0C0D] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[60ch]">
              <p className="text-[0.875rem] uppercase tracking-[0.1em] text-white/70 font-semibold">
                Não tem a certeza da solução indicada?
              </p>
              <h2 className="mt-2 text-[1.625rem] sm:text-[2.125rem] leading-tight font-normal text-white">
                Fale diretamente com a nossa equipa em Braga.
              </h2>
              <p className="mt-3 text-[0.96875rem] text-white/80 leading-relaxed">
                Aconselhamos o equipamento certo consoante as dimensões do vão, a utilização
                prevista e os requisitos de segurança ou proteção contra incêndio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link href="/contactos#formulario-orcamento" className="mp-btn mp-btn-primary">
                Pedir orçamento
              </Link>
              <a href={EMPRESA.telefoneHref} className="mp-btn mp-btn-outline-white tabular-nums">
                Ligar · {EMPRESA.telefoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
