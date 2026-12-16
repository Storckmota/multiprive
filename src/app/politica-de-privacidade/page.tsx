import type { Metadata } from 'next';
import { BannerPagina } from '@/components/BannerPagina';
import { PRIVACIDADE_CONTENT } from '@/content/paginas';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: PRIVACIDADE_CONTENT.seo.title,
  description: PRIVACIDADE_CONTENT.seo.description,
  alternates: { canonical: '/politica-de-privacidade' },
};

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <BannerPagina
        etiqueta={`RGPD · ${PRIVACIDADE_CONTENT.atualizacao}`}
        titulo={PRIVACIDADE_CONTENT.titulo}
        subtitulo="Informação transparente sobre o tratamento de dados pessoais recolhidos através deste website."
        imagemBase="/images/studio/banner-arquitetura"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Política de privacidade Multipreve"
        breadcrumb={[
          { label: 'Início', href: '/' },
          { label: 'Política de privacidade' },
        ]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mp-wrap max-w-[820px] space-y-10">
          {PRIVACIDADE_CONTENT.seccoes.map((sec) => (
            <article key={sec.titulo} className="space-y-3 border-b border-[var(--mp-seam)] pb-8 last:border-b-0">
              <h2 className="text-[1.375rem] sm:text-[1.625rem] font-medium text-[var(--mp-graphite)]">
                {sec.titulo}
              </h2>
              {sec.paragrafos.map((p) => (
                <p key={p} className="text-[1.03125rem] text-[var(--mp-ink)] leading-relaxed">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
