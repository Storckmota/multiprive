'use client';

import { useEffect, useRef, useState } from 'react';

const CENAS_HERO = [
  {
    src: '/images/studio/hero-multipreve.jpg',
    alt: 'Porta seccionada residencial antracite Multipreve em moradia contemporânea',
  },
  {
    src: '/images/studio/banner-arquitetura.jpg',
    alt: 'Porta seccionada envidraçada em alumínio bronze ao entardecer',
  },
  {
    src: '/images/studio/seccionada-industrial.jpg',
    alt: 'Portas seccionadas industriais Multipreve com visores e porta de serviço',
  },
  {
    src: '/images/studio/geze-porta-vidro.jpg',
    alt: 'Porta automática de vidro Geze em fachada comercial moderna',
  },
  {
    src: '/images/studio/automatismos-portao.jpg',
    alt: 'Portão exterior de correr automatizado em entrada residencial de granito',
  },
] as const;

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pausado, setPausado] = useState(false);
  const [videoAtivo, setVideoAtivo] = useState(false);
  const [cenaAtual, setCenaAtual] = useState(0);

  // Animação cinematográfica garantida (Ken Burns + crossfade) caso o vídeo MP4 ainda carregue ou esteja bloqueado por proxy/webview
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || pausado) return;

    const timer = window.setInterval(() => {
      setCenaAtual((prev) => (prev + 1) % CENAS_HERO.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [pausado]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Se o navegador ou proxy bloquear autoplay/MP4, o showreel fotográfico animado continua visível
    });
  }, []);

  function alternarReproducao() {
    const video = videoRef.current;
    setPausado((prev) => {
      const proximo = !prev;
      if (video) {
        if (proximo) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      }
      return proximo;
    });
  }

  return (
    <>
      {/* Camada 1: Showreel arquitetónico animado com <img> JPEG direto (nunca fica tela preta) */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {CENAS_HERO.map((cena, idx) => {
          const ativa = idx === cenaAtual;
          return (
            <img
              key={cena.src}
              src={cena.src}
              alt=""
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className="absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] ease-linear"
              style={{
                opacity: ativa ? 1 : 0,
                transform: ativa && !pausado ? 'translate3d(0, 0, 0) scale(1.045)' : 'translate3d(0, 0, 0) scale(1)',
                transitionDuration: ativa ? '900ms, 4500ms' : '900ms, 900ms',
                willChange: 'transform, opacity',
              }}
            />
          );
        })}
      </div>

      {/* Camada 2: Vídeo MP4 HD nativo estabilizado (30fps sub-pixel) — entra suavemente apenas quando reproduz */}
      <video
        ref={videoRef}
        src="/videos/multipreve-hero.mp4?v=2"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setVideoAtivo(true)}
        onError={() => setVideoAtivo(false)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          videoAtivo ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Camada de contraste cinematográfica: preserva o movimento à direita e garante leitura limpa à esquerda */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0C0D]/88 via-[#0B0C0D]/58 to-[#0B0C0D]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B0C0D] via-[#0B0C0D]/55 to-transparent"
      />

      {/* Controlo discreto Liquid Glass de pausa/reprodução (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={alternarReproducao}
        aria-label={pausado ? 'Reproduzir movimento de fundo' : 'Pausar movimento de fundo'}
        className="hidden sm:inline-flex items-center gap-2 absolute right-6 bottom-28 z-20 px-3.5 py-2 rounded-full text-[0.75rem] font-medium text-white/90 mp-glass-bar cursor-pointer hover:text-white transition-colors"
      >
        {pausado ? (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>Reproduzir</span>
          </>
        ) : (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
            <span>Pausar vídeo</span>
          </>
        )}
      </button>
    </>
  );
}
