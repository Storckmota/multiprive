import Link from 'next/link';
import { BannerPagina } from '@/components/BannerPagina';
import { EMPRESA } from '@/content/empresa';

export default function NotFound() {
  return (
    <>
      <BannerPagina
        etiqueta="Erro 404"
        titulo="Página não encontrada."
        subtitulo="O endereço que procura pode ter sido movido ou já não existir. Utilize os atalhos abaixo para navegar pelo site da Multipreve."
        imagemBase="/images/studio/hero-multipreve"
        imagemWidth={1344}
        imagemHeight={756}
        imagemAlt="Multipreve Braga"
        breadcrumb={[{ label: 'Início', href: '/' }, { label: 'Página não encontrada' }]}
        ctaHref="/"
        ctaLabel="Voltar ao início"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mp-wrap flex flex-wrap gap-3.5">
          <Link href="/produtos" className="mp-btn mp-btn-primary">
            Ver produtos
          </Link>
          <Link href="/assistencia-tecnica" className="mp-btn mp-btn-secondary">
            Assistência técnica
          </Link>
          <Link href="/catalogos" className="mp-btn mp-btn-secondary">
            Catálogos PDF
          </Link>
          <a href={EMPRESA.telefoneHref} className="mp-btn mp-btn-dark tabular-nums">
            Ligar · {EMPRESA.telefoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
