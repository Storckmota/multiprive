import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { FormularioOrcamento } from '@/components/FormularioOrcamento';
import { MapaSobClique } from '@/components/MapaSobClique';
import { EMPRESA } from '@/content/empresa';
import { CONTACTOS_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: CONTACTOS_CONTENT.seo.title,
  description: CONTACTOS_CONTENT.seo.description,
  alternates: { canonical: '/contactos' },
};

export default function ContactosPage() {
  return (
    <>
      <BannerPagina
        etiqueta="Nogueira · Braga"
        titulo={CONTACTOS_CONTENT.titulo}
        subtitulo={CONTACTOS_CONTENT.introducao}
        imagemBase="/images/studio/geze-porta-vidro"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Contactos e pedido de orçamento Multipreve em Braga"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Contactos' }]}
      />

      <section className="bg-[var(--mp-surface)] border-b border-[var(--mp-seam)] py-16 sm:py-24">
        <div className="mp-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Formulário de orçamento */}
            <div className="lg:col-span-7">
              <h2 className="text-[1.625rem] sm:text-[1.875rem] font-normal mb-2">
                Pedido de orçamento
              </h2>
              <div className="w-10 h-[2px] bg-[var(--mp-red)] mb-6" />
              <FormularioOrcamento />
            </div>

            {/* Contactos diretos e dados da sede */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0B0C0D] text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
                <div>
                  <p className="text-[0.8125rem] uppercase tracking-[0.08em] text-[var(--mp-red)] font-semibold">
                    Sede e Fabrico Próprio
                  </p>
                  <h2 className="mt-1.5 text-[1.375rem] font-medium text-white">
                    {EMPRESA.denominacao}
                  </h2>
                </div>

                <dl className="border-t border-white/10 pt-5 space-y-5 text-[0.96875rem]">
                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-white/60">
                      Telefone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={EMPRESA.telefoneHref}
                        className="text-[1.5rem] font-semibold text-white hover:text-[var(--mp-red)] transition-colors tabular-nums"
                      >
                        {EMPRESA.telefoneDisplay}
                      </a>
                      <span className="block text-[0.8125rem] text-white/65 mt-0.5">
                        {EMPRESA.telefoneNota}
                      </span>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-white/60">
                      Fax
                    </dt>
                    <dd className="mt-1 font-medium text-white/90 tabular-nums">
                      {EMPRESA.faxDisplay}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-white/60">
                      E-mail
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={EMPRESA.emailHref}
                        className="font-semibold text-white hover:text-[var(--mp-red)] transition-colors underline underline-offset-4 break-all"
                      >
                        {EMPRESA.email}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-white/60">
                      Morada
                    </dt>
                    <dd className="mt-1 text-white/90">
                      <p className="font-medium">{EMPRESA.moradaLinha1}</p>
                      <p className="text-white/75">{EMPRESA.moradaLinha2}</p>
                    </dd>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <dt className="text-[0.8125rem] uppercase tracking-[0.06em] text-white/60">
                      Redes
                    </dt>
                    <dd className="mt-2.5 flex items-center gap-3">
                      <a
                        href={EMPRESA.redes.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full bg-[var(--mp-red)] text-white text-[0.875rem] font-semibold hover:bg-[var(--mp-red-hover)] transition-colors"
                      >
                        Facebook ↗
                      </a>
                      <a
                        href={EMPRESA.redes.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full bg-white/10 text-white text-[0.875rem] font-semibold hover:bg-white/20 transition-colors"
                      >
                        LinkedIn ↗
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa sob clique */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mp-wrap">
          <h2 className="text-[1.625rem] sm:text-[2rem] font-normal mb-5">
            Como chegar às nossas instalações
          </h2>
          <MapaSobClique />
        </div>
      </section>
    </>
  );
}
