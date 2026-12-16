'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { CORES_SECCIONADAS, type CorSeccionadaId, EMPRESA } from '@/content/empresa';

interface PortaSeccionadaInterativaProps {
  /** 'hero' na Home; 'large' na página /produtos/portas-seccionadas */
  variant?: 'hero' | 'large';
  /** Callback opcional para propagar a cor selecionada (ex.: para o formulário) */
  onCorChange?: (corId: CorSeccionadaId) => void;
}

/**
 * Coordenadas percentuais exatas do vão da garagem em /images/studio/porta-fachada.jpg (1152×864):
 * x = 150..1001 (13.02%..86.89%, largura 73.87%), y = 242..759 (28.01%..87.85%, altura 59.84%).
 */
const VAO_STYLE = {
  left: '13.02%',
  top: '28.01%',
  width: '73.87%',
  height: '59.84%',
} as const;

export function PortaSeccionadaInterativa({
  variant = 'hero',
  onCorChange,
}: PortaSeccionadaInterativaProps) {
  const [corId, setCorId] = useState<CorSeccionadaId>('RAL9010');
  const [aberta, setAberta] = useState(false);
  const uid = useId().replace(/:/g, '');

  const corAtual =
    CORES_SECCIONADAS.find((c) => c.id === corId) ?? CORES_SECCIONADAS[0];

  function selecionarCor(novaCor: CorSeccionadaId) {
    setCorId(novaCor);
    setAberta(false);
    onCorChange?.(novaCor);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('multipreve:cor', { detail: novaCor }));
    }
  }

  const hrefOrcamento = `/contactos?produto=portas-seccionadas&cor=${encodeURIComponent(corAtual.id)}#formulario-orcamento`;
  const isLarge = variant === 'large';

  return (
    <div
      className="mp-sim-root w-full bg-white rounded-2xl border border-[var(--mp-seam)] shadow-[0_18px_48px_-16px_rgba(11,12,13,0.12)] overflow-hidden"
      aria-label="Simulador fotográfico de porta seccionada 40 mm Multipreve"
    >
      {/* Inputs nativos ligados por CSS :has() + estado React — funciona sempre, mesmo sem hidratação JS */}
      {CORES_SECCIONADAS.map((cor) => (
        <input
          key={cor.id}
          id={`${uid}-cor-${cor.id}`}
          type="radio"
          name={`${uid}-cor-porta`}
          value={cor.id}
          checked={corId === cor.id}
          onChange={() => selecionarCor(cor.id)}
          className={`sr-only mp-cor-${cor.id}`}
        />
      ))}
      <input
        id={`${uid}-abrir`}
        type="checkbox"
        checked={aberta}
        onChange={(e) => setAberta(e.target.checked)}
        className="sr-only mp-toggle-aberta"
      />

      {/* Palco fotográfico real: fachada em granito/betão + vão exato com folha deslizante nas 8 cores */}
      <div className="relative w-full aspect-[4/3] bg-[#16181A] overflow-hidden select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/studio/porta-fachada.jpg"
          alt="Fachada residencial com porta seccionada Multipreve de 40 mm"
          width={1152}
          height={864}
          loading="eager"
          decoding="async"
          className="block w-full h-full object-cover"
        />

        {/* Etiqueta flutuante Liquid Glass sincronizada por CSS nativo */}
        <div
          aria-hidden="true"
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 inline-flex items-center px-3 py-1.5 rounded-full bg-[#0B0C0D]/78 backdrop-blur-md border border-white/20 text-white text-[0.75rem] sm:text-[0.8125rem] font-medium shadow-md"
        >
          {CORES_SECCIONADAS.map((cor) => (
            <span
              key={cor.id}
              className={`mp-sim-pill-item mp-txt-${cor.id} items-center gap-2`}
            >
              <span
                className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                style={{ backgroundColor: cor.hex }}
              />
              <span>Painel 40 mm · {cor.codigo}</span>
            </span>
          ))}
        </div>

        {/* Vão real da garagem: interior revelado ao abrir + folha fotográfica deslizante */}
        <div
          className="absolute overflow-hidden shadow-[inset_0_12px_28px_rgba(0,0,0,0.65)]"
          style={VAO_STYLE}
        >
          {/* Interior escuro da garagem + chamada direta para orçamento revelada quando a porta sobe */}
          <div className="mp-door-reveal absolute inset-0 bg-gradient-to-b from-[#0E1012] via-[#191C20] to-[#101215] text-white flex flex-col items-center justify-center text-center p-4 sm:p-6">
            <span className="w-8 h-[2px] bg-[var(--mp-red)] mb-2.5" aria-hidden="true" />
            <p className="text-[1.0625rem] sm:text-[1.375rem] font-medium leading-tight text-white">
              Peça o seu orçamento
            </p>
            <p className="mt-1 text-[0.8125rem] sm:text-[0.9375rem] text-white/80">
              {CORES_SECCIONADAS.map((cor) => (
                <span key={cor.id} className={`mp-sim-label-item mp-txt-${cor.id}`}>
                  {cor.nome} ({cor.codigo})
                </span>
              ))}
            </p>
            <a
              href={EMPRESA.telefoneHref}
              className="mt-2.5 text-[1.125rem] sm:text-[1.375rem] font-semibold text-white hover:text-[var(--mp-red)] transition-colors tabular-nums"
            >
              {EMPRESA.telefoneDisplay}
            </a>
            <div className="mt-3">
              <Link
                href={hrefOrcamento}
                className="mp-btn mp-btn-primary text-[0.8125rem] sm:text-[0.875rem] min-h-[38px] px-4 py-2"
              >
                Orçamento nesta cor
              </Link>
            </div>
          </div>

          {/* Folha fotográfica real de 5 painéis (40 mm) que desliza verticalmente para o teto */}
          <div className="mp-door-curtain absolute inset-0 bg-[#1B1D20]">
            {CORES_SECCIONADAS.map((cor) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={cor.id}
                src={`/images/studio/porta-folha-${cor.id}.jpg`}
                alt={`Porta seccionada Multipreve de 5 painéis de 40 mm em ${cor.nome} (${cor.codigo})`}
                width={851}
                height={517}
                loading="eager"
                decoding="async"
                className={`mp-sim-leaf mp-leaf-${cor.id} absolute inset-0 w-full h-full object-cover`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Controlo de abertura/fecho + seletor tátil das 8 cores de série */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[1rem] font-semibold text-[var(--mp-graphite)] leading-snug">
              {CORES_SECCIONADAS.map((cor) => (
                <span key={cor.id} className={`mp-sim-label-item mp-txt-${cor.id} items-baseline gap-1.5`}>
                  <span>{cor.nome}</span>
                  <span className="font-normal text-[var(--mp-muted)] tabular-nums">
                    · {cor.codigo}
                  </span>
                </span>
              ))}
            </p>
            <p className="text-[0.8125rem] text-[var(--mp-muted)]">
              Cores aproximadas. Confirme na amostra RAL oficial em obra.
            </p>
          </div>

          {/* Label ligado ao checkbox nativo — abre e fecha a porta com 100% de garantia */}
          <label
            htmlFor={`${uid}-abrir`}
            className="mp-btn mp-btn-dark mp-btn-abrir-porta text-[0.90625rem] shrink-0 min-h-[44px] cursor-pointer select-none"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
              className="mp-abrir-chevron transition-transform duration-300"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
            <span className="mp-txt-abrir">Abrir porta</span>
            <span className="mp-txt-fechar">Fechar porta</span>
          </label>
        </div>

        {/* Amostras das 8 cores reais em <label> ligados aos <input type="radio"> nativos */}
        <div
          role="radiogroup"
          aria-label="Escolher acabamento da porta seccionada"
          className="grid grid-cols-4 sm:grid-cols-8 gap-2"
        >
          {CORES_SECCIONADAS.map((cor) => (
            <label
              key={cor.id}
              htmlFor={`${uid}-cor-${cor.id}`}
              title={`${cor.nome} (${cor.codigo})`}
              className={`mp-swatch-${cor.id} group relative flex flex-col items-center justify-center min-h-[48px] p-1.5 rounded-lg border border-[var(--mp-seam)] bg-white hover:border-[var(--mp-graphite)] cursor-pointer transition-all duration-150 select-none`}
            >
              <span
                className="block w-full h-5 rounded-[4px] border border-black/15"
                style={{
                  backgroundColor: cor.hex,
                  backgroundImage: cor.madeira
                    ? `repeating-linear-gradient(0deg, transparent, transparent 3px, ${cor.veioEscuro}44 3px, ${cor.veioEscuro}44 4px)`
                    : undefined,
                }}
              />
              <span className="mt-1.5 text-[0.6875rem] font-medium text-[var(--mp-graphite)] leading-none tabular-nums truncate max-w-full">
                {cor.madeira
                  ? cor.id === 'MADEIRA-CLARA'
                    ? 'Mad. cl.'
                    : 'Mad. esc.'
                  : cor.codigo.replace('RAL ', '')}
              </span>
            </label>
          ))}
        </div>

        {isLarge && (
          <div className="pt-3 border-t border-[var(--mp-seam)] flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.875rem] text-[var(--mp-muted)]">
              A cor selecionada segue automaticamente para o formulário de orçamento.
            </p>
            <Link href={hrefOrcamento} className="mp-btn mp-btn-primary text-[0.9375rem]">
              Pedir orçamento em {corAtual.codigo}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
