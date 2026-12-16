'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { EMPRESA, NAVEGACAO_PRODUTOS } from '@/content/empresa';
import { BrandLogo } from './BrandLogo';

const LINKS_PRINCIPAIS = [
  { label: 'Serviços', href: '/servicos', esconderMd: false },
  { label: 'Assistência', href: '/assistencia-tecnica', esconderMd: true },
  { label: 'Catálogos', href: '/catalogos', esconderMd: false },
  { label: 'Empresa', href: '/empresa', esconderMd: true },
  { label: 'Contactos', href: '/contactos', esconderMd: false },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const mobileDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 36);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha o menu móvel nativo automaticamente quando o utilizador navega para outra página
  useEffect(() => {
    if (mobileDetailsRef.current) {
      mobileDetailsRef.current.open = false;
    }
  }, [pathname]);

  function fecharMenuMovel() {
    if (mobileDetailsRef.current) {
      mobileDetailsRef.current.open = false;
    }
  }

  const produtosAtivo = pathname.startsWith('/produtos');
  const homeAtiva = pathname === '/';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
      {/* Barra flutuante Apple Liquid Glass */}
      <div
        className={`pointer-events-auto mx-auto max-w-[1260px] rounded-2xl px-4 sm:px-5 h-[72px] flex items-center justify-between gap-2 sm:gap-3 transition-[background,box-shadow,border-color] duration-200 ${
          scrolled ? 'mp-glass-bar-scrolled' : 'mp-glass-bar'
        }`}
      >
        <BrandLogo onDark compact />

        {/* Navegação visível logo a partir de 768px (md:) incluindo o painel de pré-visualização */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-0.5 lg:gap-1">
          <Link
            href="/"
            aria-current={homeAtiva ? 'page' : undefined}
            className={`relative px-2.5 lg:px-3 py-2 rounded-lg text-[0.8125rem] font-medium tracking-[0.04em] uppercase transition-colors duration-150 ${
              homeAtiva
                ? 'text-white bg-white/12'
                : 'text-white/85 hover:text-white hover:bg-white/8'
            }`}
          >
            Início
            {homeAtiva && (
              <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-[var(--mp-red)]" />
            )}
          </Link>

          {/* Produtos: link direto para /produtos + submenu Liquid Glass em hover/focus CSS puro */}
          <div className="relative group">
            <Link
              href="/produtos"
              aria-current={produtosAtivo ? 'page' : undefined}
              className={`relative inline-flex items-center gap-1 px-2.5 lg:px-3 py-2 rounded-lg text-[0.8125rem] font-medium tracking-[0.04em] uppercase transition-colors duration-150 ${
                produtosAtivo
                  ? 'text-white bg-white/12'
                  : 'text-white/85 hover:text-white hover:bg-white/8'
              }`}
            >
              <span>Produtos</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
              {produtosAtivo && (
                <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-[var(--mp-red)]" />
              )}
            </Link>

            {/* Submenu Liquid Glass (abre por CSS puro em hover e focus-within) */}
            <div className="pt-3 absolute left-0 top-full opacity-0 pointer-events-none translate-y-[-6px] group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 transition-all duration-200 z-50">
              <div className="mp-glass-dropdown w-[540px] rounded-2xl p-3 text-[var(--mp-graphite)]">
                <div className="grid grid-cols-2 gap-1.5">
                  {NAVEGACAO_PRODUTOS.map((item) => {
                    const ativo = pathname === item.href;
                    return (
                      <Link
                        key={item.slug}
                        href={item.href}
                        className={`block p-3 rounded-xl border transition-colors duration-150 ${
                          ativo
                            ? 'bg-white border-[var(--mp-red)] text-[var(--mp-red)]'
                            : 'border-transparent hover:bg-white text-[var(--mp-graphite)]'
                        }`}
                      >
                        <span className="block text-[0.9375rem] font-semibold leading-snug">
                          {item.nome}
                        </span>
                        <span className="block mt-0.5 text-[0.8125rem] text-[var(--mp-muted)] leading-snug">
                          {item.subtitulo}
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-2 pt-2.5 px-2 border-t border-black/10 flex items-center justify-between text-[0.875rem]">
                  <Link
                    href="/produtos"
                    className="font-semibold text-[var(--mp-red)] hover:underline underline-offset-4"
                  >
                    Ver todas as 6 linhas →
                  </Link>
                  <Link
                    href="/catalogos"
                    className="text-[var(--mp-muted)] hover:text-[var(--mp-graphite)]"
                  >
                    Catálogos PDF
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {LINKS_PRINCIPAIS.map((link) => {
            const ativo = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={ativo ? 'page' : undefined}
                className={`${
                  link.esconderMd ? 'hidden lg:inline-flex' : 'inline-flex'
                } relative px-2.5 lg:px-3 py-2 rounded-lg text-[0.8125rem] font-medium tracking-[0.04em] uppercase transition-colors duration-150 ${
                  ativo
                    ? 'text-white bg-white/12'
                    : 'text-white/85 hover:text-white hover:bg-white/8'
                }`}
              >
                {link.label}
                {ativo && (
                  <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-[var(--mp-red)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Telefone + CTA + Menu móvel nativo (<details> 100% clicável mesmo sem JS) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={EMPRESA.telefoneHref}
            title={EMPRESA.telefoneNota}
            className="hidden xl:inline-flex items-center gap-2 text-[0.875rem] font-semibold text-white/95 hover:text-white tabular-nums px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="text-[var(--mp-red)]"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {EMPRESA.telefoneDisplay}
          </a>

          <Link
            href="/contactos#formulario-orcamento"
            className="hidden sm:inline-flex mp-btn mp-btn-primary text-[0.8125rem] lg:text-[0.875rem] min-h-[40px] lg:min-h-[42px] px-3.5 lg:px-4 rounded-xl whitespace-nowrap"
          >
            Pedir orçamento
          </Link>

          {/* Menu móvel em <details> nativo: abre/fecha diretamente pelo navegador em ecrãs < 768px */}
          <details ref={mobileDetailsRef} className="mp-mobile-details md:hidden relative">
            <summary
              aria-label="Abrir ou fechar menu de navegação"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-xl border border-white/25 text-white bg-white/10 hover:bg-white/20 cursor-pointer select-none"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="mp-icon-burger"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="mp-icon-close"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </summary>

            {/* Painel de navegação móvel Liquid Glass */}
            <div
              id="menu-movel"
              role="navigation"
              aria-label="Menu de navegação móvel"
              className="fixed inset-x-3 top-[92px] bottom-3 z-50 rounded-2xl bg-[#0B0C0D]/95 backdrop-blur-2xl border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.65)] text-white overflow-y-auto overscroll-contain"
            >
              <div className="p-5 pb-10 flex flex-col gap-5">
                <div className="flex flex-col divide-y divide-white/10">
                  <Link
                    href="/"
                    onClick={fecharMenuMovel}
                    className={`py-3 text-[1.0625rem] font-semibold ${
                      homeAtiva ? 'text-[#ff4d4d]' : 'text-white'
                    }`}
                  >
                    Início
                  </Link>
                  <Link
                    href="/produtos"
                    onClick={fecharMenuMovel}
                    className={`py-3 text-[1.0625rem] font-semibold ${
                      produtosAtivo ? 'text-[#ff4d4d]' : 'text-white'
                    }`}
                  >
                    Todos os Produtos
                  </Link>
                  {LINKS_PRINCIPAIS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={fecharMenuMovel}
                      className={`py-3 text-[1.0625rem] font-semibold ${
                        pathname === link.href ? 'text-[#ff4d4d]' : 'text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-white/15 pt-4">
                  <p className="text-[0.75rem] uppercase tracking-[0.1em] text-white/60 mb-2">
                    Linhas de Produto
                  </p>
                  <ul className="divide-y divide-white/10">
                    {NAVEGACAO_PRODUTOS.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          onClick={fecharMenuMovel}
                          className={`block py-2.5 ${
                            pathname === item.href ? 'text-[#ff4d4d] font-semibold' : 'text-white'
                          }`}
                        >
                          <span className="block text-[0.9375rem] font-medium">{item.nome}</span>
                          <span className="block text-[0.8125rem] text-white/65">
                            {item.subtitulo}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <Link
                    href="/contactos#formulario-orcamento"
                    onClick={fecharMenuMovel}
                    className="mp-btn mp-btn-primary w-full rounded-xl"
                  >
                    Pedir orçamento
                  </Link>
                  <a
                    href={EMPRESA.telefoneHref}
                    className="mp-btn mp-btn-outline-white w-full rounded-xl tabular-nums"
                  >
                    Ligar · {EMPRESA.telefoneDisplay}
                  </a>
                  <p className="text-[0.8125rem] text-white/60 text-center">
                    {EMPRESA.telefoneNota}
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
