const services = [
  {
    id: "01",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7h18M3 12h18M3 17h18" />
        <rect x="1" y="3" width="22" height="18" rx="2" />
      </svg>
    ),
    title: "Дигитализиране на Кройки",
    brief: "Хартиените ви кройки стават точни CAD файлове — с шевни добавки, засечки и линии на основата.",
    formats: ["DXF", "PLT", "PDF", "Gerber"],
  },
  {
    id: "02",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20M6 20V10l6-6 6 6v10" />
        <rect x="9" y="14" width="6" height="6" />
      </svg>
    ),
    title: "Градиране на Размери",
    brief: "Базова кройка → пълен размерен диапазон, със запазено перфектно прилягане и пропорции.",
    formats: ["S–3XL", "EU", "По Заявка"],
  },
  {
    id: "03",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="8" height="8" />
        <rect x="13" y="3" width="8" height="8" />
        <rect x="3" y="13" width="8" height="8" />
        <path d="M13 17h8M17 13v8" />
      </svg>
    ),
    title: "Изработка на Маркери",
    brief: "Оптимално подреждане на кройките — минимален разход на плат, максимална ефективност на разкроя.",
    formats: ["Авто", "Ръчно", "Lectra"],
  },
  {
    id: "04",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </svg>
    ),
    title: "Плотиране и Принтиране",
    brief: "Принтиране на кройки и маркери в реален размер чрез професионален плотер.",
    formats: ["1:1 Мащаб", "A0+", "Ролков"],
  },
  {
    id: "05",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    title: "Корекции и Модификации",
    brief: "Корекции на прилягане, шевни добавки, оптимизация на съществуващи кройки за серийно производство.",
    formats: ["Прилягане", "Производство", "Документация"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32"
      style={{ background: "#f7f9fd" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="overline-label">// Услуги</span>
            <span className="block w-8 h-px bg-[#f5a623]/60" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="font-display font-bold text-4xl lg:text-5xl leading-tight"
              style={{ color: "#0f2046" }}
            >
              Всичко от{" "}
              <span className="text-[#f5a623]">Кройка</span>
              <br />
              до Производство
            </h2>
            <p
              className="max-w-sm text-base leading-relaxed"
              style={{ color: "#3a5070" }}
            >
              Пълен CAD процес — от дигитализиране до готови файлове за
              производство.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card rounded-xl p-7 bg-white"
              style={{
                animationDelay: `${index * 80}ms`,
              }}
            >
              {/* Number + Icon */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{
                    background: "rgba(77,156,248,0.08)",
                    color: "#4d9cf8",
                  }}
                >
                  {service.icon}
                </div>
                <span
                  className="font-mono text-xl font-medium"
                  style={{ color: "#d0d9ef" }}
                >
                  {service.id}
                </span>
              </div>

              {/* Content */}
              <h3
                className="font-display font-semibold text-xl mb-3 leading-snug"
                style={{ color: "#0f2046" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "#3a5070" }}
              >
                {service.brief}
              </p>

              {/* Format tags */}
              <div className="flex flex-wrap gap-2">
                {service.formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded"
                    style={{
                      background: "rgba(77,156,248,0.08)",
                      color: "#4d9cf8",
                    }}
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="rounded-xl p-7 flex flex-col justify-between"
            style={{
              background: "linear-gradient(135deg, #0f2046 0%, #162d60 100%)",
              border: "1px solid #1e3d7a",
            }}
          >
            <div>
              <div
                className="w-10 h-px mb-6"
                style={{ background: "#f5a623" }}
              />
              <h3 className="font-display font-bold text-xl text-white mb-3 leading-snug">
                Имате специфично изискване?
              </h3>
              <p className="text-sm text-[#6b85b8] leading-relaxed">
                Свържете се с нас за индивидуална оферта и консултация.
              </p>
            </div>
            <a
              href="/booking"
              className="btn-amber inline-flex items-center gap-2 mt-8 px-5 py-3 text-xs font-mono tracking-[0.1em] uppercase self-start"
            >
              Запитване
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
