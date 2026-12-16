import Link from 'next/link';
import { EMPRESA } from '@/content/empresa';
import type { BreadcrumbItem } from './Breadcrumb';
import { Picture } from './Picture';

interface BannerPaginaProps {
  titulo: string;
  subtitulo?: string;
  etiqueta?: string;
  imagemBase: string;
  imagemWidth: number;
  imagemHeight: number;
  imagemAlt: string;
  breadcrumb: BreadcrumbItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

/**
 * Cabeçalho fotográfico escuro de largura total para todas as páginas internas,
 * compatível com o cabeçalho transparente fixo no topo.
 */
export function BannerPagina({
  titulo,
  subtitulo,
  etiqueta,
  imagemBase,
  imagemWidth,
  imagemHeight,
  imagemAlt,
  breadcrumb,
  ctaHref,
  ctaLabel,
}: BannerPaginaProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumb.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${EMPRESA.dominio}${item.href}` } : {}),
    })),
  };

  return (
    <section className="relative bg-[#0B0C0D] text-white overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Fotografia de fundo em largura total com velatura escura para alto contraste */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Picture
          base={imagemBase}
          width={imagemWidth}
          height={imagemHeight}
          alt={imagemAlt}
          priority
          fullBleed
          className="block w-full h-full"
          imgClassName="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0D]/92 via-[#0B0C0D]/76 to-[#0B0C0D]/55" />
      </div>

      <div className="mp-wrap relative z-10">
        {/* Breadcrumb claro */}
        <nav aria-label="Caminho de navegação" className="text-[0.875rem] text-white/70">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {breadcrumb.map((item, idx) => {
              const ultimo = idx === breadcrumb.length - 1;
              return (
                <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.href && !ultimo ? (
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current={ultimo ? 'page' : undefined} className="text-white font-medium">
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 max-w-[740px]">
          {etiqueta && (
            <p className="text-[0.9375rem] text-white/85 font-medium">{etiqueta}</p>
          )}
          <div className="w-12 h-[2px] bg-[var(--mp-red)] mt-3 mb-5" />
          <h1 className="text-[2.25rem] sm:text-[3.125rem] leading-[1.08] font-normal text-white">
            {titulo}
          </h1>
          {subtitulo && (
            <p className="mt-4 text-[1.0625rem] sm:text-[1.125rem] text-white/85 leading-relaxed max-w-[60ch]">
              {subtitulo}
            </p>
          )}

          {ctaHref && ctaLabel && (
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link href={ctaHref} className="mp-btn mp-btn-primary">
                {ctaLabel}
              </Link>
              <a
                href={EMPRESA.telefoneHref}
                className="mp-btn mp-btn-outline-white tabular-nums"
              >
                Ligar · {EMPRESA.telefoneDisplay}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
