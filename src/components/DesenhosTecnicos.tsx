/**
 * Desenhos técnicos vetoriais planos em SVG para produtos sem fotografia grande limpa
 * (Portas automáticas de vidro Geze, Automatismos Sommer/Genius e padrões de grades).
 * Estilo: traço arquitetónico exato, sem gradientes nem 3D falso.
 */

export function DesenhoPortaVidroGeze({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-[2px] ${
        compact ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      <svg
        viewBox="0 0 640 340"
        className="w-full h-auto block"
        role="img"
        aria-label="Desenho técnico em alçado frontal de porta automática de correr em vidro Geze com duas folhas móveis, duas folhas fixas e operador superior"
      >
        {/* Fundo do vão e linhas de referência arquitetónica */}
        <rect x="24" y="24" width="592" height="276" fill="#FFFFFF" stroke="#26282A" strokeWidth="1.5" />

        {/* Operador superior estreito (Slimdrive) */}
        <rect x="24" y="24" width="592" height="34" fill="#26282A" />
        <rect x="286" y="34" width="68" height="14" rx="1" fill="#D20000" />
        <circle cx="320" cy="41" r="2.5" fill="#FFFFFF" />

        {/* Folha fixa esquerda */}
        <rect x="28" y="62" width="138" height="234" fill="#F2F3F4" stroke="#696663" strokeWidth="1.2" />
        <line x1="48" y1="90" x2="110" y2="152" stroke="#C5CACF" strokeWidth="1" />
        <line x1="58" y1="84" x2="104" y2="130" stroke="#C5CACF" strokeWidth="1" />

        {/* Folha móvel esquerda */}
        <rect x="170" y="62" width="148" height="234" fill="#FFFFFF" stroke="#26282A" strokeWidth="1.5" />
        <line x1="196" y1="104" x2="262" y2="170" stroke="#D8DCDF" strokeWidth="1.2" />
        <line x1="210" y1="96" x2="254" y2="140" stroke="#D8DCDF" strokeWidth="1" />
        {/* Seta de deslizamento esquerda */}
        <line x1="274" y1="184" x2="212" y2="184" stroke="#D20000" strokeWidth="1.8" />
        <polyline points="222,177 212,184 222,191" fill="none" stroke="#D20000" strokeWidth="1.8" />

        {/* Folha móvel direita */}
        <rect x="322" y="62" width="148" height="234" fill="#FFFFFF" stroke="#26282A" strokeWidth="1.5" />
        <line x1="354" y1="104" x2="420" y2="170" stroke="#D8DCDF" strokeWidth="1.2" />
        <line x1="368" y1="96" x2="412" y2="140" stroke="#D8DCDF" strokeWidth="1" />
        {/* Seta de deslizamento direita */}
        <line x1="366" y1="184" x2="428" y2="184" stroke="#D20000" strokeWidth="1.8" />
        <polyline points="418,177 428,184 418,191" fill="none" stroke="#D20000" strokeWidth="1.8" />

        {/* Folha fixa direita */}
        <rect x="474" y="62" width="138" height="234" fill="#F2F3F4" stroke="#696663" strokeWidth="1.2" />
        <line x1="504" y1="90" x2="566" y2="152" stroke="#C5CACF" strokeWidth="1" />

        {/* Linha de pavimento */}
        <line x1="12" y1="300" x2="628" y2="300" stroke="#26282A" strokeWidth="2" />

        {/* Cotas técnicas */}
        <line x1="170" y1="316" x2="470" y2="316" stroke="#696663" strokeWidth="1" />
        <line x1="170" y1="311" x2="170" y2="321" stroke="#696663" strokeWidth="1" />
        <line x1="470" y1="311" x2="470" y2="321" stroke="#696663" strokeWidth="1" />
        <text
          x="320"
          y="332"
          textAnchor="middle"
          fill="#696663"
          fontSize="11"
          fontFamily="Archivo, sans-serif"
        >
          PASSAGEM LIVRE · ABERTURA AUTOMÁTICA BILATERAL
        </text>
      </svg>
    </div>
  );
}

export function DesenhoAutomatismos({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full bg-[var(--mp-surface)] border border-[var(--mp-seam)] rounded-[2px] ${
        compact ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      <svg
        viewBox="0 0 640 340"
        className="w-full h-auto block"
        role="img"
        aria-label="Esquema técnico dos três tipos de automatismos: calha de teto para garagem, motor de correr com cremalheira e atuador de batente"
      >
        {/* Painel 1: Garagem (calha de teto — Sommer Sprint / Marathon / Duo Vision) */}
        <rect x="16" y="20" width="194" height="252" fill="#FFFFFF" stroke="#D8DCDF" strokeWidth="1.2" />
        <text x="30" y="44" fill="#26282A" fontSize="12" fontWeight="600" fontFamily="Archivo, sans-serif">
          GARAGEM · TETO
        </text>
        {/* Calha superior e motor */}
        <line x1="36" y1="78" x2="188" y2="78" stroke="#26282A" strokeWidth="4" />
        <rect x="148" y="68" width="40" height="20" fill="#D20000" />
        {/* Carro e braço articulado até porta */}
        <rect x="78" y="72" width="22" height="12" fill="#26282A" />
        <line x1="88" y1="84" x2="54" y2="124" stroke="#696663" strokeWidth="2.5" />
        {/* Painéis da porta em corte lateral */}
        <rect x="44" y="114" width="10" height="132" fill="#26282A" />
        <line x1="44" y1="146" x2="54" y2="146" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="44" y1="178" x2="54" y2="178" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="44" y1="210" x2="54" y2="210" stroke="#FFFFFF" strokeWidth="1.5" />
        {/* Seta de movimento */}
        <line x1="72" y1="230" x2="72" y2="152" stroke="#D20000" strokeWidth="1.6" />
        <polyline points="66,162 72,152 78,162" fill="none" stroke="#D20000" strokeWidth="1.6" />
        <line x1="30" y1="246" x2="196" y2="246" stroke="#26282A" strokeWidth="1.5" />
        <text x="30" y="294" fill="#696663" fontSize="11" fontFamily="Archivo, sans-serif">
          Sprint · Marathon · Duo Vision
        </text>

        {/* Painel 2: Portão de correr (cremalheira — Genius Style / Milord / Falcon) */}
        <rect x="223" y="20" width="194" height="252" fill="#FFFFFF" stroke="#D8DCDF" strokeWidth="1.2" />
        <text x="237" y="44" fill="#26282A" fontSize="12" fontWeight="600" fontFamily="Archivo, sans-serif">
          EXTERIOR · CORRER
        </text>
        {/* Folha do portão */}
        <rect x="242" y="102" width="154" height="114" fill="#F2F3F4" stroke="#26282A" strokeWidth="1.6" />
        {[262, 282, 302, 322, 342, 362, 382].map((x) => (
          <line key={x} x1={x} y1="102" x2={x} y2="216" stroke="#B9BFC4" strokeWidth="1.2" />
        ))}
        {/* Cremalheira + motorredutor */}
        <line x1="242" y1="224" x2="396" y2="224" stroke="#26282A" strokeWidth="3" strokeDasharray="6 3" />
        <rect x="356" y="210" width="36" height="36" fill="#26282A" />
        <circle cx="374" cy="228" r="8" fill="none" stroke="#D20000" strokeWidth="2" />
        {/* Seta horizontal */}
        <line x1="262" y1="84" x2="356" y2="84" stroke="#D20000" strokeWidth="1.8" />
        <polyline points="346,78 356,84 346,90" fill="none" stroke="#D20000" strokeWidth="1.8" />
        <line x1="237" y1="246" x2="403" y2="246" stroke="#26282A" strokeWidth="1.5" />
        <text x="237" y="294" fill="#696663" fontSize="11" fontFamily="Archivo, sans-serif">
          Style · Milord · Falcon (2000 kg)
        </text>

        {/* Painel 3: Portão de batente (vista em planta — Sommer Twist / Genius Elite / Linear / Trigon) */}
        <rect x="430" y="20" width="194" height="252" fill="#FFFFFF" stroke="#D8DCDF" strokeWidth="1.2" />
        <text x="444" y="44" fill="#26282A" fontSize="12" fontWeight="600" fontFamily="Archivo, sans-serif">
          EXTERIOR · BATENTE
        </text>
        {/* Pilares em planta */}
        <rect x="448" y="186" width="24" height="24" fill="#26282A" />
        <rect x="582" y="186" width="24" height="24" fill="#26282A" />
        {/* Folhas fechadas (tracejado) */}
        <line x1="472" y1="198" x2="582" y2="198" stroke="#B9BFC4" strokeWidth="2" strokeDasharray="5 4" />
        {/* Arcos de abertura */}
        <path d="M 472 198 A 55 55 0 0 0 527 143" fill="none" stroke="#D20000" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d="M 582 198 A 55 55 0 0 1 527 143" fill="none" stroke="#D20000" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* Folhas abertas */}
        <line x1="472" y1="198" x2="472" y2="132" stroke="#26282A" strokeWidth="3.5" />
        <line x1="582" y1="198" x2="582" y2="132" stroke="#26282A" strokeWidth="3.5" />
        {/* Atuadores */}
        <line x1="458" y1="186" x2="472" y2="154" stroke="#D20000" strokeWidth="2.5" />
        <line x1="596" y1="186" x2="582" y2="154" stroke="#D20000" strokeWidth="2.5" />
        <text x="444" y="294" fill="#696663" fontSize="11" fontFamily="Archivo, sans-serif">
          Twist · Elite · Linear · Trigon
        </text>
      </svg>
    </div>
  );
}

/**
 * Comparador técnico em SVG dos três padrões reais de grades de enrolar (varão de 8 mm)
 * desenhados com base na página 2 de grades.pdf: Concha, Aro e Losango.
 */
export function ComparadorPadroesGrades() {
  const padroes = [
    {
      id: 'concha',
      nome: 'Concha',
      nota: 'Varão de 8 mm em arcos sobrepostos unidos por grampos horizontais.',
      svg: (
        <svg
          viewBox="0 0 240 160"
          className="w-full h-auto block"
          role="img"
          aria-label="Desenho técnico do padrão Concha em varão de 8 mm"
        >
          <rect width="240" height="160" fill="#FFFFFF" />
          {[0, 1, 2].map((row) => {
            const y = 36 + row * 48;
            const offset = row % 2 === 1 ? 30 : 0;
            return (
              <g key={row} stroke="#26282A" strokeWidth="3.2" fill="none">
                {[-30, 30, 90, 150, 210].map((x) => (
                  <path
                    key={x}
                    d={`M ${x + offset} ${y + 22} C ${x + offset + 6} ${y - 16}, ${x + offset + 54} ${y - 16}, ${x + offset + 60} ${y + 22}`}
                  />
                ))}
                {/* Grampos de união */}
                {[0, 60, 120, 180].map((gx) => (
                  <rect
                    key={gx}
                    x={gx + offset + 24}
                    y={y + 18}
                    width="12"
                    height="7"
                    rx="1"
                    fill="#696663"
                    stroke="none"
                  />
                ))}
              </g>
            );
          })}
        </svg>
      ),
    },
    {
      id: 'aro',
      nome: 'Aro',
      nota: 'Varão de 8 mm em anéis circulares alinhados com ligações verticais e laterais.',
      svg: (
        <svg
          viewBox="0 0 240 160"
          className="w-full h-auto block"
          role="img"
          aria-label="Desenho técnico do padrão Aro em varão de 8 mm"
        >
          <rect width="240" height="160" fill="#FFFFFF" />
          {[32, 82, 132].map((cy) => (
            <g key={cy}>
              {[36, 92, 148, 204].map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={cy}
                  r="20"
                  fill="none"
                  stroke="#26282A"
                  strokeWidth="3.2"
                />
              ))}
              {/* Grampos laterais entre aros */}
              {[59, 115, 171].map((gx) => (
                <rect key={gx} x={gx} y={cy - 3.5} width="10" height="7" rx="1" fill="#696663" />
              ))}
            </g>
          ))}
          {/* Ligações verticais */}
          {[36, 92, 148, 204].map((cx) => (
            <g key={cx}>
              <rect x={cx - 4} y={53} width="8" height="8" rx="1" fill="#696663" />
              <rect x={cx - 4} y={103} width="8" height="8" rx="1" fill="#696663" />
            </g>
          ))}
        </svg>
      ),
    },
    {
      id: 'losango',
      nome: 'Losango',
      nota: 'Malha geométrica em varão de 8 mm com alta visibilidade de montra e reforço estrutural.',
      svg: (
        <svg
          viewBox="0 0 240 160"
          className="w-full h-auto block"
          role="img"
          aria-label="Desenho técnico do padrão Losango em varão de 8 mm"
        >
          <rect width="240" height="160" fill="#FFFFFF" />
          {[0, 1, 2, 3].map((row) => {
            const y = 16 + row * 40;
            const shift = row % 2 === 1 ? 26 : 0;
            return (
              <g key={row} stroke="#26282A" strokeWidth="3.2" fill="none" strokeLinejoin="miter">
                {[-26, 26, 78, 130, 182, 234].map((x) => (
                  <polyline
                    key={x}
                    points={`${x + shift},${y + 20} ${x + shift + 16},${y} ${x + shift + 36},${y} ${x + shift + 52},${y + 20} ${x + shift + 36},${y + 40} ${x + shift + 16},${y + 40} ${x + shift},${y + 20}`}
                  />
                ))}
                {/* Grampos nas uniões horizontais */}
                {[16, 68, 120, 172].map((gx) => (
                  <rect
                    key={gx}
                    x={gx + shift + 4}
                    y={y - 3.5}
                    width="12"
                    height="7"
                    rx="1"
                    fill="#696663"
                    stroke="none"
                  />
                ))}
              </g>
            );
          })}
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {padroes.map((p) => (
        <div
          key={p.id}
          className="bg-white border border-[var(--mp-seam)] rounded-[2px] overflow-hidden flex flex-col"
        >
          <div className="border-b border-[var(--mp-seam)] p-4 bg-white">{p.svg}</div>
          <div className="p-4 bg-[var(--mp-surface)] flex-1">
            <h3 className="text-[1.125rem] font-semibold text-[var(--mp-graphite)]">{p.nome}</h3>
            <p className="mt-1.5 text-[0.9375rem] text-[var(--mp-muted)] leading-relaxed">
              {p.nota}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
