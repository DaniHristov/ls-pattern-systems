const testimonials = [
  {
    quote:
      "Работим с LS Pattern Systems вече 2 години. Дигитализирането е прецизно, файловете са production-ready от първия опит. Спестява ни огромно количество време.",
    name: "Иван Петров",
    role: "Производствен директор",
    company: "Fashion BG",
    initials: "ИП",
    accentColor: "#4d9cf8",
  },
  {
    quote:
      "Градирането беше изключително точно — всички размери паснаха перфектно. Маркерите намалиха разхода на плат с над 8%. Препоръчвам без колебание.",
    name: "Мария Ангелова",
    role: "Главен технолог",
    company: "TekStyle OOD",
    initials: "МА",
    accentColor: "#f5a623",
  },
  {
    quote:
      "Бързо изпълнение, ясна комуникация и файлове в точния формат за нашата Lectra система. Точно това ни трябваше за серийно производство.",
    name: "Стефан Николов",
    role: "Собственик",
    company: "Studio N",
    initials: "СН",
    accentColor: "#4d9cf8",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#f5a623"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32"
      style={{ background: "#eef2fa" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="overline-label">// Клиенти</span>
            <span className="block w-8 h-px bg-[#f5a623]/60" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="font-display font-bold text-4xl lg:text-5xl leading-tight"
              style={{ color: "#0f2046" }}
            >
              Какво Казват{" "}
              <span style={{ color: "#f5a623" }}>Клиентите</span>
            </h2>
            <p
              className="max-w-xs text-sm leading-relaxed"
              style={{ color: "#3a5070" }}
            >
              Дългосрочни партньорства с модни брандове, ателиета и производители.
            </p>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card rounded-xl p-7">
              <StarRating />

              {/* Quote mark */}
              <div
                className="font-display text-5xl leading-none mb-2"
                style={{ color: t.accentColor, opacity: 0.3 }}
              >
                &ldquo;
              </div>

              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "#1a2f5a" }}
              >
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-[#e2e9f7]">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-semibold text-white"
                  style={{ background: t.accentColor }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#0f2046" }}
                  >
                    {t.name}
                  </div>
                  <div className="font-mono text-[10px] tracking-wide" style={{ color: "#6b85b8" }}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div
          className="mt-12 rounded-2xl p-8 flex flex-wrap gap-8 justify-between items-center"
          style={{ background: "white", border: "1px solid #e2e9f7" }}
        >
          {[
            { value: "200+", label: "Реализирани Проекта" },
            { value: "50+", label: "Доволни Клиента" },
            { value: "5+", label: "Години Опит" },
            { value: "8%", label: "Средно Спестен Плат" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span
                className="font-display font-bold text-3xl"
                style={{ color: "#f5a623" }}
              >
                {stat.value}
              </span>
              <span
                className="font-mono text-[10px] tracking-[0.12em] uppercase"
                style={{ color: "#6b85b8" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
