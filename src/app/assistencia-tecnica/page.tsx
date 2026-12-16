import type { Metadata } from 'next';
import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { FormularioOrcamento } from '@/components/FormularioOrcamento';
import { Picture } from '@/components/Picture';
import { EMPRESA } from '@/content/empresa';
import { ASSISTENCIA_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: ASSISTENCIA_CONTENT.seo.title,
  description: ASSISTENCIA_CONTENT.seo.description,
  alternates: { canonical: '/assistencia-tecnica' },
};

export default function AssistenciaTecnicaPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Reparação e Manutenção · Braga"
        titulo={ASSISTENCIA_CONTENT.titulo}
        subtitulo={ASSISTENCIA_CONTENT.introducao}
        imagemBase={ASSISTENCIA_CONTENT.imagem.base}
        imagemWidth={ASSISTENCIA_CONTENT.imagem.width}
        imagemHeight={ASSISTENCIA_CONTENT.imagem.height}
        imagemAlt={ASSISTENCIA_CONTENT.imagem.alt}
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Assistência técnica' }]}
        ctaHref="#pedir-assistencia"
        ctaLabel="Pedir assistência técnica"
      />

      {/* Equipamentos reparados */}
      <section className="bg-white border-b border-[var(--mp-seam)] py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                </span>
                <span>Intervenção Técnica Especializada</span>
              </div>

              <h2 className="text-[1.875rem] sm:text-[2.5rem] leading-[1.1] font-normal">
                Equipamentos abrangidos pela nossa assistência
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {ASSISTENCIA_CONTENT.equipamentos.map((eq) => (
                  <article
                    key={eq.titulo}
                    className="bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-2xl p-6"
                  >
                    <h3 className="text-[1.125rem] font-semibold text-[var(--mp-graphite)]">
                      {eq.titulo}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                      {eq.detalhe}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative px-4 py-4">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-[68%] h-[62%] rounded-3xl border-[1.5px] border-[var(--mp-red)]/85 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[52%] h-[42%] rounded-3xl bg-[var(--mp-red)] pointer-events-none"
              />
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-[#16181A]">
                <Picture
                  base={ASSISTENCIA_CONTENT.imagem.base}
                  width={ASSISTENCIA_CONTENT.imagem.width}
                  height={ASSISTENCIA_CONTENT.imagem.height}
                  alt={ASSISTENCIA_CONTENT.imagem.alt}
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloco dedicado a administrações de condomínios */}
      <section className="bg-[#0B0C0D] text-white py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[0.875rem] uppercase tracking-[0.1em] text-[var(--mp-red)] font-semibold">
                Condomínios e Empresas
              </p>
              <h2 className="text-[1.875rem] sm:text-[2.5rem] leading-[1.1] font-normal text-white">
                {ASSISTENCIA_CONTENT.condominios.titulo}
              </h2>
              <p className="text-[1.03125rem] text-white/80 leading-relaxed max-w-[56ch]">
                {ASSISTENCIA_CONTENT.condominios.texto}
              </p>
              <div className="pt-3 flex flex-wrap gap-3.5">
                <a href={EMPRESA.telefoneHref} className="mp-btn mp-btn-primary tabular-nums">
                  Ligar · {EMPRESA.telefoneDisplay}
                </a>
                <Link href="/produtos/portas-corta-fogo" className="mp-btn mp-btn-outline-white">
                  Ver portas corta-fogo Ninz
                </Link>
              </div>
              <p className="text-[0.8125rem] text-white/65">{EMPRESA.telefoneNota}.</p>
            </div>

            <div className="lg:col-span-6 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-[1.25rem] font-medium text-white">
                Como agilizar o pedido de reparação
              </h3>
              <ol className="space-y-4">
                {ASSISTENCIA_CONTENT.condominios.comoPedir.map((passo, idx) => (
                  <li key={passo} className="flex items-start gap-4 text-[0.96875rem] text-white/85">
                    <span className="w-8 h-8 rounded-full bg-[var(--mp-red)] text-white flex items-center justify-center font-semibold text-[0.875rem] shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="pt-1 leading-relaxed">{passo}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário pré-selecionado para assistência */}
      <section id="pedir-assistencia" className="bg-[var(--mp-surface)] py-16 sm:py-24">
        <div className="mp-wrap max-w-[820px]">
          <div className="text-center mb-10">
            <h2 className="text-[1.875rem] sm:text-[2.375rem] font-normal">
              Registe o seu pedido de assistência
            </h2>
            <p className="mt-2.5 text-[1rem] text-[var(--mp-muted)]">
              Descreva a avaria e a localidade ou ligue diretamente para{' '}
              <a
                href={EMPRESA.telefoneHref}
                className="font-semibold text-[var(--mp-red)] hover:underline tabular-nums"
              >
                {EMPRESA.telefoneDisplay}
              </a>
              .
            </p>
          </div>
          <FormularioOrcamento produtoInicial="assistencia-tecnica" />
        </div>
      </section>
    </>
  );
}
