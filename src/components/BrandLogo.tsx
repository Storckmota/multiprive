import Link from 'next/link';

interface BrandLogoProps {
  /** Variante com fundo transparente adaptada a fundos escuros (cabeçalho Liquid Glass e rodapé) */
  onDark?: boolean;
  /** Tamanho compacto mantendo sempre o ficheiro abaixo da sua resolução nativa (150x64) */
  compact?: boolean;
}

/**
 * Componente único para o logotipo da Multipreve.
 * Usa PNG transparente sem fundo branco (variante clara para fundos brancos e variante de alto contraste para fundos escuros).
 */
export function BrandLogo({ onDark = false, compact = false }: BrandLogoProps) {
  const width = compact ? 116 : 132;
  const height = compact ? 50 : 56;
  const src = onDark ? '/images/multipreve-logo-dark.png' : '/images/multipreve-logo.png';

  return (
    <Link
      href="/"
      aria-label="Multipreve – Prevenção e Segurança, Lda | Página inicial"
      className="inline-flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#D20000] transition-opacity duration-150 hover:opacity-90"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Multipreve – Prevenção e Segurança, Lda"
        width={width}
        height={height}
        decoding="async"
        className="block h-auto shrink-0"
        style={{ maxWidth: `${width}px`, width: `${width}px`, height: `${height}px` }}
      />
    </Link>
  );
}
