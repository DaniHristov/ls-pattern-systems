export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#040d22] blueprint-grid">
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(77,156,248,0.07) 0%, transparent 70%)",
        }}
      />
      {/* Amber radial accent — bottom right */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 100% 100%, rgba(245,166,35,0.07) 0%, transparent 60%)",
        }}
      />

      {/* CAD Visualization — right side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] hidden lg:block pointer-events-none opacity-80">
        <CadVisualization />
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-20 lg:pb-24">
        <div className="max-w-2xl">
          {/* Overline */}
          <div className="animate-fade-up delay-100 flex items-center gap-3 mb-8">
            <span className="overline-label">// CAD Услуги</span>
            <span className="block w-8 h-px bg-[#f5a623]/40" />
            <span className="overline-label text-[#6b85b8]">България</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-200 font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight mb-6 text-[#dbe6ff]">
            Прецизни{" "}
            <span className="gradient-text">CAD Услуги</span>
            <br />
            за Производство
            <br />
            на Облекло
          </h1>

          {/* Description */}
          <p className="animate-fade-up delay-300 text-[#6b85b8] text-lg leading-relaxed mb-10 max-w-lg">
            Дигитализиране, градиране и изработка на разкройни схеми — CAD
            файлове готови за производство, съвместими с Lectra, Gerber и
            Optitex.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up delay-400 flex flex-wrap gap-4 mb-16">
            <a
              href="/booking"
              className="btn-amber inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-mono tracking-[0.1em] uppercase"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Запази Среща
            </a>
            <a
              href="#services"
              className="btn-ghost inline-flex items-center gap-2 px-7 py-3.5 text-sm font-mono tracking-[0.1em] uppercase"
            >
              Разгледай Услугите
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-up delay-500 flex flex-wrap gap-8">
            {[
              { value: "5+", label: "Години Опит" },
              { value: "200+", label: "Реализирани Проекта" },
              { value: "50+", label: "Активни Клиента" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span className="font-display font-bold text-2xl text-[#f5a623]">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#3a5180]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech stack strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#1e3d7a]/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-12 flex items-center gap-8 overflow-hidden">
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#3a5180] shrink-0">
            Съвместимо със
          </span>
          {["Lectra", "Gerber AccuMark", "Optitex", "Tukatech", "CLO3D"].map(
            (brand) => (
              <span
                key={brand}
                className="font-mono text-[10px] tracking-wide text-[#3a5180] hover:text-[#6b85b8] transition-colors shrink-0 cursor-default"
              >
                {brand}
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 animate-pulse-amber">
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#3a5180]">
          надолу
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#3a5180] to-transparent" />
      </div>
    </section>
  );
}

function CadVisualization() {
  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Grid */}
      <defs>
        <pattern id="cadGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" stroke="#1e3d7a" strokeWidth="0.5" fill="none" opacity="0.5" />
        </pattern>
        <pattern id="cadGridMinor" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" stroke="#162d5e" strokeWidth="0.3" fill="none" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="520" height="520" fill="url(#cadGridMinor)" />
      <rect width="520" height="520" fill="url(#cadGrid)" />

      {/* Main garment front pattern — bodice-like shape */}
      <path
        d="M 200 90 C 200 90 220 78 260 78 C 300 78 320 90 320 90 L 348 128 L 356 172 C 360 192 362 215 362 240 L 358 340 L 348 400 L 260 410 L 172 400 L 162 340 L 158 240 C 158 215 160 192 164 172 L 172 128 Z"
        stroke="#4d9cf8"
        strokeWidth="1.5"
        fill="rgba(77,156,248,0.04)"
      />

      {/* Armhole curves */}
      <path
        d="M 200 90 C 185 100 172 118 172 128"
        stroke="#4d9cf8"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M 320 90 C 335 100 348 118 348 128"
        stroke="#4d9cf8"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Neckline */}
      <path
        d="M 200 90 C 215 82 225 78 260 78 C 295 78 305 82 320 90"
        stroke="#4d9cf8"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Center front line — dashed */}
      <line
        x1="260"
        y1="78"
        x2="260"
        y2="410"
        stroke="#4d9cf8"
        strokeWidth="0.8"
        strokeDasharray="6 4"
        opacity="0.5"
      />

      {/* Grain line */}
      <line x1="260" y1="160" x2="260" y2="340" stroke="#f5a623" strokeWidth="1.5" />
      <polygon points="260,150 255,165 265,165" fill="#f5a623" />
      <polygon points="260,350 255,335 265,335" fill="#f5a623" />

      {/* Notch points */}
      {[
        [260, 78], [172, 240], [358, 240], [260, 410],
        [200, 90], [320, 90], [162, 340], [358, 340]
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#f5a623" opacity="0.8" />
      ))}

      {/* Seam allowance offset — dotted */}
      <path
        d="M 194 88 C 194 88 214 74 260 74 C 306 74 326 88 326 88 L 356 128 L 366 175 C 370 196 372 218 372 244 L 367 344 L 356 407 L 260 418 L 164 407 L 153 344 L 148 244 C 148 218 150 196 154 175 L 164 128 Z"
        stroke="#4d9cf8"
        strokeWidth="0.8"
        strokeDasharray="3 5"
        opacity="0.25"
      />

      {/* Measurement annotations */}
      {/* Width at bust */}
      <line x1="158" y1="240" x2="362" y2="240" stroke="#f5a623" strokeWidth="0.6" opacity="0.4" strokeDasharray="2 4" />
      <text x="370" y="244" fill="#f5a623" fontSize="8" fontFamily="'IBM Plex Mono', monospace" opacity="0.7">
        92cm
      </text>

      {/* Height */}
      <line x1="120" y1="78" x2="120" y2="410" stroke="#f5a623" strokeWidth="0.6" opacity="0.4" strokeDasharray="2 4" />
      <line x1="115" y1="78" x2="125" y2="78" stroke="#f5a623" strokeWidth="0.8" opacity="0.5" />
      <line x1="115" y1="410" x2="125" y2="410" stroke="#f5a623" strokeWidth="0.8" opacity="0.5" />
      <text x="90" y="250" fill="#f5a623" fontSize="8" fontFamily="'IBM Plex Mono', monospace" opacity="0.7" transform="rotate(-90, 90, 250)">
        67cm
      </text>

      {/* Coordinate labels */}
      <text x="258" y="70" fill="#4d9cf8" fontSize="7" fontFamily="'IBM Plex Mono', monospace" opacity="0.6">
        CF
      </text>
      <text x="148" y="246" fill="#4d9cf8" fontSize="7" fontFamily="'IBM Plex Mono', monospace" opacity="0.6">
        SL
      </text>
      <text x="364" y="246" fill="#4d9cf8" fontSize="7" fontFamily="'IBM Plex Mono', monospace" opacity="0.6">
        SL
      </text>

      {/* Corner coordinates */}
      <text x="380" y="78" fill="#3a5180" fontSize="7" fontFamily="'IBM Plex Mono', monospace">
        0,0
      </text>

      {/* Technical label */}
      <rect x="380" y="380" width="120" height="40" rx="2" fill="rgba(22,45,96,0.6)" stroke="#1e3d7a" strokeWidth="0.8" />
      <text x="388" y="394" fill="#6b85b8" fontSize="7" fontFamily="'IBM Plex Mono', monospace">
        ПРЕДНА · РАЗМ: M
      </text>
      <text x="388" y="406" fill="#f5a623" fontSize="7" fontFamily="'IBM Plex Mono', monospace">
        v1.0 · DXF
      </text>

      {/* Crosshair cursor effect */}
      <g opacity="0.6">
        <line x1="260" y1="130" x2="280" y2="130" stroke="#f5a623" strokeWidth="1" />
        <line x1="270" y1="120" x2="270" y2="140" stroke="#f5a623" strokeWidth="1" />
        <circle cx="270" cy="130" r="5" stroke="#f5a623" strokeWidth="0.8" fill="none" />
      </g>
    </svg>
  );
}
