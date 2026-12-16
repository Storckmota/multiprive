interface PictureProps {
  /** Caminho sem extensão, ex.: /images/studio/hero-multipreve */
  base: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  fullBleed?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Componente de imagem direta em JPEG progressivo de alta compatibilidade
 * (evita falhas de <source srcSet> e AVIF em proxies ou webviews).
 */
export function Picture({
  base,
  alt,
  width,
  height,
  priority = false,
  fullBleed = false,
  className = '',
  imgClassName = '',
}: PictureProps) {
  const classes = [className, imgClassName].filter(Boolean).join(' ');

  return (
    <img
      src={`${base}.jpg`}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={classes}
      style={fullBleed ? undefined : { maxWidth: `${width}px` }}
    />
  );
}
