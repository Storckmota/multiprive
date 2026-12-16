import type { Metadata } from 'next';
import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { Picture } from '@/components/Picture';
import { EMPRESA } from '@/content/empresa';
import { EMPRESA_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: EMPRESA_CONTENT.seo.title,
  description: EMPRESA_CONTENT.seo.description,
  alternates: { canonical: '/empresa' },
};

export default function EmpresaPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Braga · Desde 2001 · 25 Anos de Atividade"
        titulo={EMPRESA_CONTENT.titulo}
        subtitulo={EMPRESA_CONTENT.introducao}
        imagemBase="/images/studio/hero-multipreve"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Porta seccionada Multipreve instalada em moradia em Braga"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Empresa' }]}
        ctaHref="/contactos#formulario-orcamento"
        ctaLabel="Falar connosco"
      />

      {/* História e estrutura */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24 overflow-hidden">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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
                  base={EMPRESA_CONTENT.imagem.base}
                  width={EMPRESA_CONTENT.imagem.width}
                  height={EMPRESA_CONTENT.imagem.height}
                  alt={EMPRESA_CONTENT.imagem.alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>A Nossa História</span>
              </div>

              <h2 className="text-[1.875rem] sm:text-[2.5rem] leading-[1.1] font-normal">
                Experiência no setor e formação contínua em Nogueira, Braga
              </h2>

              <div className="space-y-4">
                {EMPRESA_CONTENT.historia.map((paragrafo) => (
                  <p key={paragrafo} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed">
                    {paragrafo}
                  </p>
                ))}
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {EMPRESA_CONTENT.areas.map((area) => (
                  <div
                    key={area.titulo}
                    className="bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-2xl p-5"
                  >
                    <h3 className="text-[1rem] font-semibold text-[var(--mp-graphite)]">
                      {area.titulo}
                    </h3>
                    <p className="mt-2 text-[0.875rem] text-[var(--mp-muted)] leading-relaxed">
                      {area.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Identificação legal, registos e marcas parceiras */}
      <section className="bg-[var(--mp-surface)] py-16 sm:py-24">
        <div className="mp-wrap grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[var(--mp-seam)] p-6 sm:p-8 shadow-sm">
            <h2 className="text-[1.5rem] sm:text-[1.75rem] font-normal">
              Identificação e registos oficiais
            </h2>
            <div className="w-10 h-[2px] bg-[var(--mp-red)] mt-3 mb-6" />
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-[0.96875rem]">
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Denominação social
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)]">{EMPRESA.denominacao}</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Fundação
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)] tabular-nums">
                  {EMPRESA.anoFundacao} (25 anos em 2026)
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  NIPC e Registo Comercial
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)] tabular-nums">
                  {EMPRESA.nipc} · {EMPRESA.conservatoria}
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Capital social
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)] tabular-nums">
                  {EMPRESA.capitalSocial}
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Registos setoriais
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)] tabular-nums">
                  {EMPRESA.registos[0].codigo} · {EMPRESA.registos[1].codigo}
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Adesão
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)]">
                  {EMPRESA.registos[2].entidade}
                </dd>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-[var(--mp-seam)]">
                <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-[var(--mp-muted)]">
                  Sede e instalações
                </dt>
                <dd className="mt-1 font-semibold text-[var(--mp-graphite)]">
                  {EMPRESA.moradaCompleta}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 bg-[#0B0C0D] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-normal text-white">
                Marcas parceiras
              </h2>
              <div className="w-10 h-[2px] bg-[var(--mp-red)] mt-3 mb-5" />
              <p className="text-[0.96875rem] text-white/80 leading-relaxed">
                Além do fabrico próprio em Braga, comercializamos, instalamos e damos assistência a
                cinco fabricantes europeus de referência:
              </p>
              <ul className="mt-5 space-y-2.5 text-[0.96875rem]">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mp-red)]" aria-hidden="true" />
                  <span><strong>Dierre:</strong> Portas de segurança série ASSO</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mp-red)]" aria-hidden="true" />
                  <span><strong>Ninz Firedoors:</strong> Portas corta-fogo PROGET</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mp-red)]" aria-hidden="true" />
                  <span><strong>Geze:</strong> Portas automáticas de vidro e ferragens</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mp-red)]" aria-hidden="true" />
                  <span><strong>Sommer:</strong> Automatismos de garagem e batente</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mp-red)]" aria-hidden="true" />
                  <span><strong>Genius (Faac Group):</strong> Automatismos residenciais e industriais</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/produtos" className="mp-btn mp-btn-primary">
                Ver produtos
              </Link>
              <Link href="/catalogos" className="mp-btn mp-btn-outline-white">
                Ver catálogos PDF
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
