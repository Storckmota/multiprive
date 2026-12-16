'use client';

import { useState } from 'react';
import { EMPRESA } from '@/content/empresa';

/**
 * Mapa carregado apenas após clique explícito do utilizador (sem pedidos externos nem cookies no carregamento inicial).
 */
export function MapaSobClique() {
  const [ativo, setAtivo] = useState(false);

  return (
    <div className="bg-white border border-[var(--mp-seam)] rounded-[2px] overflow-hidden">
      {!ativo ? (
        <div className="p-6 sm:p-8 bg-[var(--mp-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-[1.1875rem] font-semibold text-[var(--mp-graphite)]">
              Localização em Nogueira, Braga
            </h3>
            <p className="text-[0.96875rem] text-[var(--mp-muted)]">
              {EMPRESA.moradaCompleta}
            </p>
            <p className="text-[0.8125rem] text-[var(--mp-muted)] tabular-nums">
              Coordenadas: {EMPRESA.coordenadas.lat}, {EMPRESA.coordenadas.lng} · O mapa só é
              carregado após clique para respeitar a sua privacidade.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAtivo(true)}
              className="mp-btn mp-btn-dark"
            >
              Carregar mapa interativo
            </button>
            <a
              href={EMPRESA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-btn mp-btn-secondary"
            >
              Obter direções ↗
            </a>
          </div>
        </div>
      ) : (
        <div>
          <iframe
            title="Mapa das instalações da Multipreve em Nogueira, Braga"
            src={EMPRESA.openStreetMapEmbedUrl}
            className="w-full h-[360px] sm:h-[420px] block border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="p-4 bg-[var(--mp-surface)] border-t border-[var(--mp-seam)] flex flex-wrap items-center justify-between gap-3 text-[0.875rem]">
            <span className="text-[var(--mp-muted)]">
              Dados do mapa: OpenStreetMap · {EMPRESA.moradaCompleta}
            </span>
            <a
              href={EMPRESA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--mp-graphite)] hover:text-[var(--mp-red)] underline underline-offset-4"
            >
              Obter direções ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
