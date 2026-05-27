const steps = [
  {
    number: "01",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Изпращате Кройки",
    description: "Изпратете физически кройки, снимки или съществуващи файлове. Приемаме всякакъв формат.",
    tag: "Изпращане",
  },
  {
    number: "02",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "CAD Обработка",
    description: "Прецизно дигитализиране и техническа обработка — шевни добавки, засечки, линии на основата и означения.",
    tag: "Обработка",
  },
  {
    number: "03",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
    title: "Градиране и Оптимизация",
    description: "Пълен размерен диапазон и оптимална схема за разкрой — минимален разход на плат.",
    tag: "Оптимизация",
  },
  {
    number: "04",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
    title: "Доставка на Файлове",
    description: "Файлове готови за производство — изпратени дигитално или разпечатани на плотер в реален размер.",
    tag: "Доставка",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-24 lg:py-32 blueprint-grid"
      style={{ background: "#040d22" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="overline-label">// Процес на Работа</span>
            <span className="block w-8 h-px bg-[#f5a623]/40" />
          </div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-[#dbe6ff] leading-tight">
            От Кройка до{" "}
            <span className="text-[#4d9cf8]">Производство</span>
            <br />
            в 4 Стъпки
          </h2>
        </div>

        {/* Steps — desktop horizontal, mobile vertical */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div
            className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #1e3d7a 15%, #1e3d7a 85%, transparent 100%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col">
                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div
                    className="lg:hidden absolute left-6 top-full w-px h-6 z-10"
                    style={{
                      background:
                        "linear-gradient(to bottom, #1e3d7a, transparent)",
                    }}
                  />
                )}

                {/* Step card */}
                <div
                  className="relative rounded-xl p-6 h-full"
                  style={{
                    background: "rgba(11, 26, 56, 0.8)",
                    border: "1px solid #1e3d7a",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {/* Number badge — sits on the connector line */}
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(245,166,35,0.1)",
                        border: "1px solid rgba(245,166,35,0.25)",
                        color: "#f5a623",
                      }}
                    >
                      {step.icon}
                    </div>
                    <span
                      className="font-mono text-2xl font-medium"
                      style={{ color: "#f5a623" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Tag */}
                  <span
                    className="font-mono text-[9px] tracking-[0.2em] uppercase mb-2 block"
                    style={{ color: "#3a5180" }}
                  >
                    {step.tag}
                  </span>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-lg text-[#dbe6ff] mb-3 leading-snug">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#6b85b8] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center gap-6 justify-between py-8 border-t border-[#1e3d7a]/50">
          <div>
            <p className="font-display font-semibold text-xl text-[#dbe6ff] mb-1">
              Готови да започнете?
            </p>
            <p className="text-sm text-[#6b85b8]">
              Бързо изпълнение · Готови за производство файлове · Надеждна
              комуникация
            </p>
          </div>
          <a
            href="/booking"
            className="btn-amber inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-mono tracking-[0.1em] uppercase shrink-0"
          >
            Стартирайте Проект
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
