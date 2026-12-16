import Link from 'next/link';
import { EMPRESA } from '@/content/empresa';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${EMPRESA.dominio}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Caminho de navegação" className="text-[0.875rem] text-[var(--mp-muted)]">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, idx) => {
            const ultimo = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {item.href && !ultimo ? (
                  <Link
                    href={item.href}
                    className="hover:text-[var(--mp-graphite)] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={ultimo ? 'page' : undefined} className="text-[var(--mp-graphite)] font-medium">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
