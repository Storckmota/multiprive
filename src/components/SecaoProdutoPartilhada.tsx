import Link from 'next/link';
import { CATALOGOS } from '@/content/catalogos';
import { EMPRESA } from '@/content/empresa';
import { PRODUTOS, type ProdutoDetalhes } from '@/content/produtos';
import { AcordeaoMultipreve } from './AcordeaoMultipreve';
import { Picture } from './Picture';

export function ProductJsonLd({ produto }: { produto: ProdutoDetalhes }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: produto.nome,
    description: produto.resumoCurto,
    brand: {
      '@type': 'Brand',
      name: produto.fabricoProprio ? EMPRESA.nomeCurto : produto.marca,
    },
    manufacturer: produto.fabricoProprio
      ? {
          '@type': 'Organization',
          name: EMPRESA.denominacao,
        }
      : undefined,
    url: `${EMPRESA.dominio}/produtos/${produto.slug}`,
    ...(produto.imagens[0]
      ? { image: `${EMPRESA.dominio}${produto.imagens[0].base}.jpg` }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BlocosComunsProduto({ produto }: { produto: ProdutoDetalhes }) {
  const catalogosProduto = produto.catalogoIds
    .map((id) => CATALOGOS.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const relacionados = produto.relacionados
    .map((slug) => PRODUTOS[slug])
    .filter((p): p is ProdutoDetalhes => Boolean(p));

  const hrefOrcamento = `/contactos?produto=${encodeURIComponent(produto.slug)}#formulario-orcamento`;

  return (
    <>
      {/* Dados técnicos em tabelas legíveis */}
      <section className="bg-white border-b border-[var(--mp-seam)]">
        <div className="mp-wrap py-16 sm:py-20 space-y-12">
          {produto.tabelas.map((tabela) => (
            <div key={tabela.titulo}>
              <h2 className="text-[1.625rem] sm:text-[2rem] leading-tight font-normal mb-5">
                {tabela.titulo}
              </h2>
              <div className="overflow-x-auto border border-[var(--mp-seam)] rounded-xl shadow-[0_10px_30px_-14px_rgba(11,12,13,0.08)]">
                <table className="w-full text-left border-collapse text-[0.96875rem]">
                  <thead>
                    <tr className="bg-[#0B0C0D] text-white">
                      {tabela.colunas.map((col) => (
                        <th
                          key={col}
                          scope="col"
                          className="py-3.5 px-5 font-semibold text-white whitespace-nowrap"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--mp-seam)] bg-white">
                    {tabela.linhas.map((linha, idx) => (
                      <tr key={idx} className="hover:bg-[var(--mp-surface)]/55 transition-colors">
                        {linha.map((celula, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3.5 px-5 align-top tabular-nums ${
                              cIdx === 0
                                ? 'font-semibold text-[var(--mp-graphite)]'
                                : 'text-[var(--mp-ink)]'
                            }`}
                          >
                            {celula}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {tabela.nota && (
                <p className="mt-3 text-[0.875rem] text-[var(--mp-muted)]">{tabela.nota}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Montagem, assistência pela Multipreve e catálogos PDF */}
      <section className="bg-[var(--mp-surface)] border-b border-[var(--mp-seam)]">
        <div className="mp-wrap py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="mp-pill-badge">
                <span className="mp-pill-badge-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>Acompanhamento completo</span>
              </div>
              <h2 className="text-[1.625rem] sm:text-[2rem] leading-tight font-normal">
                Montagem e assistência pela Multipreve
              </h2>
              <p className="text-[1.03125rem] text-[var(--mp-muted)] leading-relaxed">
                {produto.montagemAssistencia}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href={hrefOrcamento} className="mp-btn mp-btn-primary">
                  Pedir orçamento
                </Link>
                <a
                  href={EMPRESA.telefoneHref}
                  className="mp-btn mp-btn-secondary tabular-nums"
                >
                  Ligar · {EMPRESA.telefoneDisplay}
                </a>
              </div>
              <p className="text-[0.8125rem] text-[var(--mp-muted)]">{EMPRESA.telefoneNota}.</p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-[1.5rem] sm:text-[1.75rem] leading-tight font-normal mb-5">
                Catálogos e documentação técnica (PDF)
              </h2>
              <ul className="bg-white border border-[var(--mp-seam)] rounded-2xl overflow-hidden divide-y divide-[var(--mp-seam)] shadow-[0_12px_32px_-14px_rgba(11,12,13,0.08)]">
                {catalogosProduto.map((cat) => (
                  <li
                    key={cat.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--mp-graphite)] text-[1rem]">
                        {cat.titulo}
                      </p>
                      <p className="mt-1 text-[0.90625rem] text-[var(--mp-muted)] leading-snug">
                        {cat.descricao}
                        {cat.idiomaNota ? ` (${cat.idiomaNota}).` : ''}
                      </p>
                    </div>
                    <a
                      href={cat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mp-btn mp-btn-outline-red shrink-0 text-[0.875rem] tabular-nums"
                    >
                      Descarregar PDF ({cat.tamanho})
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Perguntas frequentes com acordeão Concetto */}
      <section className="bg-white border-b border-[var(--mp-seam)]">
        <div className="mp-wrap py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-[1.625rem] sm:text-[2rem] leading-tight font-normal">
                Perguntas frequentes
              </h2>
              <div className="w-10 h-[2px] bg-[var(--mp-red)]" />
              <p className="text-[0.96875rem] text-[var(--mp-muted)] leading-relaxed">
                Respostas baseadas nas especificações técnicas e nos catálogos oficiais.
              </p>
            </div>
            <div className="lg:col-span-8">
              <AcordeaoMultipreve
                itens={produto.faqs.map((faq) => ({
                  titulo: faq.pergunta,
                  texto: faq.resposta,
                }))}
                abertoInicial={0}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Produtos relacionados com fotografia */}
      <section className="bg-[var(--mp-surface)]">
        <div className="mp-wrap py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--mp-seam)]">
            <div>
              <h2 className="text-[1.625rem] sm:text-[2rem] leading-tight font-normal">
                Outras linhas de produto
              </h2>
            </div>
            <Link
              href="/produtos"
              className="text-[0.9375rem] font-semibold text-[var(--mp-red)] hover:text-[var(--mp-red-hover)]"
            >
              Ver todas as 6 linhas →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {relacionados.map((rel) => {
              const foto = rel.imagens[0];
              return (
                <Link
                  key={rel.slug}
                  href={`/produtos/${rel.slug}`}
                  className="mp-card-link mp-elevated-card group overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {foto && (
                      <div className="mp-card-media aspect-[16/10] bg-[#16181A]">
                        <Picture
                          base={foto.base}
                          width={foto.width}
                          height={foto.height}
                          alt={foto.alt}
                          className="block w-full h-full"
                          imgClassName="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--mp-red)]">
                        {rel.marca}
                      </p>
                      <h3 className="mt-1.5 text-[1.25rem] font-medium text-[var(--mp-graphite)] group-hover:text-[var(--mp-red)] transition-colors">
                        {rel.nome}
                      </h3>
                      <p className="mt-2.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
                        {rel.resumoCurto}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <span className="inline-flex items-center gap-1.5 text-[0.90625rem] font-semibold text-[var(--mp-red)]">
                      Ver linha <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
