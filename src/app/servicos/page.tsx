import type { Metadata } from 'next';
import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { EMPRESA } from '@/content/empresa';
import { SERVICOS_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: SERVICOS_CONTENT.seo.title,
  description: SERVICOS_CONTENT.seo.description,
  alternates: { canonical: '/servicos' },
};

export default function ServicosPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Multipreve · Braga"
        titulo={SERVICOS_CONTENT.titulo}
        subtitulo={SERVICOS_CONTENT.introducao}
        imagemBase="/images/studio/seccionada-industrial"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Portas seccionadas industriais instaladas pela equipa Multipreve"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Serviços' }]}
        ctaHref="/contactos#formulario-orcamento"
        ctaLabel="Pedir orçamento"
      />

      {/* Os 6 serviços em cartões limpos */}
      <section className="bg-[var(--mp-surface)] border-b border-[var(--mp-seam)] py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="max-w-[66ch]">
            <div className="mp-pill-badge">
              <span className="mp-pill-badge-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </span>
              <span>Áreas de Atuação</span>
            </div>
            <h2 className="mt-5 text-[1.875rem] sm:text-[2.5rem] leading-[1.1] font-normal">
              Acompanhamento completo do primeiro contacto à manutenção
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICOS_CONTENT.listaServicos.map((serv, idx) => (
              <article
                key={serv.titulo}
                className="mp-elevated-card p-6 sm:p-7 border border-black/[0.04] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--mp-red)]/10 text-[var(--mp-red)] font-semibold text-[0.9375rem] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-[1.25rem] font-medium leading-snug text-[var(--mp-graphite)]">
                    {serv.titulo}
                  </h3>
                  <p className="mt-2.5 text-[0.96875rem] text-[var(--mp-muted)] leading-relaxed">
                    {serv.texto}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Os 3 pilares com fotografias arquitetónicas */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="max-w-[66ch]">
            <h2 className="text-[1.875rem] sm:text-[2.5rem] leading-[1.1] font-normal">
              Prevenção, segurança e qualidade
            </h2>
            <div className="w-12 h-[2px] bg-[var(--mp-red)] mt-4" />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SERVICOS_CONTENT.pilares.map((pilar) => (
              <Link
                key={pilar.titulo}
                href={pilar.href}
                className="mp-card-link mp-elevated-card group overflow-hidden flex flex-col justify-between border border-black/[0.04]"
              >
                <div>
                  <div className="mp-card-media aspect-[4/3] bg-[#16181A]">
                    <Picture
                      base={pilar.imagem.base}
                      width={pilar.imagem.width}
                      height={pilar.imagem.height}
                      alt={pilar.imagem.alt}
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[1.375rem] font-medium text-[var(--mp-graphite)] group-hover:text-[var(--mp-red)] transition-colors">
                      {pilar.titulo}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                      {pilar.texto}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <span className="inline-flex items-center gap-1.5 text-[0.90625rem] font-semibold text-[var(--mp-red)]">
                    {pilar.acao} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 bg-[#0B0C0D] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-[1.5rem] sm:text-[1.875rem] font-normal text-white">
                Precisa de orçamento ou visita técnica?
              </h2>
              <p className="mt-1.5 text-[0.96875rem] text-white/80">
                {EMPRESA.registos[0].codigo} · {EMPRESA.registos[1].codigo} · {EMPRESA.moradaLinha2}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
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
