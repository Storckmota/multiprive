import { useId } from 'react';

export interface ItemAcordeao {
  titulo: string;
  texto: string;
}

/**
 * Acordeão limpo estilo Concetto usando <details name="..."> nativo do navegador:
 * funciona com 1 item aberto de cada vez e 100% independente de hidratação JS.
 */
export function AcordeaoMultipreve({
  itens,
  abertoInicial = 0,
}: {
  itens: readonly ItemAcordeao[];
  abertoInicial?: number;
}) {
  const groupName = useId();

  return (
    <div className="border border-[var(--mp-seam)] bg-white divide-y divide-[var(--mp-seam)] rounded-xl overflow-hidden">
      {itens.map((item, idx) => (
        <details
          key={item.titulo}
          name={groupName}
          open={idx === abertoInicial}
          className="mp-acc-details"
        >
          <summary className="w-full px-5 py-4 flex items-center gap-3.5 text-left cursor-pointer hover:bg-[var(--mp-surface)]/70 transition-colors duration-150 select-none">
            <span
              aria-hidden="true"
              className="mp-acc-plus text-[1.125rem] leading-none font-medium text-[var(--mp-red)] w-4 text-center shrink-0"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="mp-acc-minus text-[1.125rem] leading-none font-medium text-[var(--mp-red)] w-4 text-center shrink-0"
            >
              −
            </span>
            <span className="text-[0.96875rem] sm:text-[1rem] font-medium text-[var(--mp-red)]">
              {item.titulo}
            </span>
          </summary>
          <div className="px-5 pb-5 pt-1 pl-12 text-[0.96875rem] text-[var(--mp-muted)] leading-relaxed">
            {item.texto}
          </div>
        </details>
      ))}
    </div>
  );
}
