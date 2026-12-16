'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { EMPRESA } from '@/content/empresa';

/**
 * Barra inferior fixa exclusiva para telemóvel com "Ligar" e "Pedir orçamento".
 * Recolhe automaticamente quando o botão de submissão do formulário está visível,
 * garantindo que nunca tapa campos nem o botão de envio.
 */
export function MobileActionBar() {
  const [ocultarPorFormulario, setOcultarPorFormulario] = useState(false);

  useEffect(() => {
    const alvos = document.querySelectorAll('[data-form-submit-zone]');
    if (!alvos.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const algumVisivel = entries.some((entry) => entry.isIntersecting);
        setOcultarPorFormulario(algumVisivel);
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.05 }
    );

    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Ações rápidas"
      aria-hidden={ocultarPorFormulario}
      className={`md:hidden fixed inset-x-0 bottom-0 z-30 bg-white border-t border-[var(--mp-seam-strong)] transition-transform duration-200 ${
        ocultarPorFormulario ? 'translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      style={{
        paddingBottom: 'max(8px, env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div className="px-4 pt-2 grid grid-cols-2 gap-2.5">
        <a
          href={EMPRESA.telefoneHref}
          tabIndex={ocultarPorFormulario ? -1 : 0}
          className="mp-btn mp-btn-secondary w-full text-[0.9375rem] tabular-nums px-3"
        >
          Ligar
        </a>
        <Link
          href="/contactos#formulario-orcamento"
          tabIndex={ocultarPorFormulario ? -1 : 0}
          className="mp-btn mp-btn-primary w-full text-[0.9375rem] px-3"
        >
          Pedir orçamento
        </Link>
      </div>
    </nav>
  );
}
