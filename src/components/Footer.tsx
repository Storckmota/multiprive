import Link from 'next/link';
import { EMPRESA, NAVEGACAO_PRODUTOS } from '@/content/empresa';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0C0D] text-white mt-auto border-t border-white/10">
      <div className="mp-wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna 1: Marca e resumo */}
          <div className="md:col-span-5 lg:col-span-4 space-y-5">
            <BrandLogo onDark compact />
            <p className="text-[0.9375rem] text-[var(--mp-footer-muted)] leading-relaxed max-w-[34ch]">
              {EMPRESA.denominacao}. Fabrico próprio de portas seccionadas e grades de segurança,
              instalação e assistência técnica em Braga desde {EMPRESA.anoFundacao}.
            </p>
            {/* Botões circulares vermelhos de redes sociais (estilo Concetto) */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={EMPRESA.redes.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Multipreve"
                className="w-11 h-11 rounded-full bg-[var(--mp-red)] hover:bg-[var(--mp-red-hover)] text-white inline-flex items-center justify-center transition-colors duration-150"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={EMPRESA.redes.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da Multipreve"
                className="w-11 h-11 rounded-full bg-[var(--mp-red)] hover:bg-[var(--mp-red-hover)] text-white inline-flex items-center justify-center transition-colors duration-150"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Coluna 2: Contactos (com sublinhado vermelho e ícones vermelhos) */}
          <div className="md:col-span-7 lg:col-span-4">
            <h2 className="text-[1.0625rem] font-medium text-white">Contactos</h2>
            <div className="w-8 h-[2px] bg-[var(--mp-red)] mt-2.5 mb-5" />
            <address className="not-italic space-y-3.5 text-[0.9375rem] text-[var(--mp-footer-muted)]">
              <div className="flex items-start gap-3">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--mp-red)] shrink-0 mt-1" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <a href={EMPRESA.telefoneHref} className="text-white font-semibold hover:underline underline-offset-4 tabular-nums">
                    {EMPRESA.telefoneDisplay}
                  </a>
                  <span className="block text-[0.8125rem] text-white/60">
                    {EMPRESA.telefoneNota} · Fax {EMPRESA.faxDisplay}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--mp-red)] shrink-0 mt-1" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href={EMPRESA.emailHref} className="text-white hover:underline underline-offset-4 break-all">
                  {EMPRESA.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--mp-red)] shrink-0 mt-1" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p className="text-white">{EMPRESA.moradaLinha1}</p>
                  <p>{EMPRESA.moradaLinha2}</p>
                </div>
              </div>
            </address>
          </div>

          {/* Coluna 3: Produtos */}
          <div className="md:col-span-6 lg:col-span-2">
            <h2 className="text-[1.0625rem] font-medium text-white">Produtos</h2>
            <div className="w-8 h-[2px] bg-[var(--mp-red)] mt-2.5 mb-5" />
            <ul className="space-y-2.5 text-[0.90625rem]">
              {NAVEGACAO_PRODUTOS.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="text-[var(--mp-footer-muted)] hover:text-white transition-colors duration-150"
                  >
                    {item.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Institucional e legal */}
          <div className="md:col-span-6 lg:col-span-2">
            <h2 className="text-[1.0625rem] font-medium text-white">Empresa</h2>
            <div className="w-8 h-[2px] bg-[var(--mp-red)] mt-2.5 mb-5" />
            <ul className="space-y-2.5 text-[0.90625rem]">
              <li>
                <Link href="/servicos" className="text-[var(--mp-footer-muted)] hover:text-white">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/assistencia-tecnica" className="text-[var(--mp-footer-muted)] hover:text-white">
                  Assistência técnica
                </Link>
              </li>
              <li>
                <Link href="/catalogos" className="text-[var(--mp-footer-muted)] hover:text-white">
                  Catálogos PDF
                </Link>
              </li>
              <li>
                <Link href="/empresa" className="text-[var(--mp-footer-muted)] hover:text-white">
                  Sobre a Multipreve
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidade" className="text-[var(--mp-footer-muted)] hover:text-white">
                  Privacidade (RGPD)
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={EMPRESA.livroReclamacoesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:underline underline-offset-4"
                >
                  Livro de Reclamações ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra legal obrigatória */}
        <div className="mt-12 pt-6 border-t border-[var(--mp-footer-border)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-[0.8125rem] text-white/60 leading-relaxed">
          <p className="tabular-nums">
            {EMPRESA.denominacao} · NIPC {EMPRESA.nipc} · {EMPRESA.conservatoria} · Capital social{' '}
            {EMPRESA.capitalSocial} · IMPIC 106785 PUB · ANPC n.º 378 · Aderente &ldquo;Portugal Sou
            Eu&rdquo;
          </p>
          <p className="shrink-0 tabular-nums text-white/75">
            © {anoAtual} {EMPRESA.nomeCurto}
          </p>
        </div>
      </div>
    </footer>
  );
}
