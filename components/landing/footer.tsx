const footerLinks = {
  Услуги: [
    "Дигитализиране",
    "Градиране",
    "Изработка на Маркери",
    "Плотиране",
    "Корекции",
  ],
  Компания: ["За Нас", "Процес", "Клиенти", "Контакти"],
  Формати: ["DXF", "PLT", "PDF", "Gerber", "Lectra"],
};

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{ background: "#02040e", borderColor: "#0f1d3a" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#f5a623] flex items-center justify-center shrink-0">
                <span className="font-display font-black text-[#030810] text-xs tracking-tight leading-none">
                  LS
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-mono text-[10px] text-[#f5a623] tracking-[0.25em] uppercase">
                  Pattern
                </span>
                <span className="font-mono text-[10px] text-[#6b85b8] tracking-[0.18em] uppercase">
                  Systems
                </span>
              </div>
            </div>

            <p className="text-sm text-[#3a5180] leading-relaxed max-w-xs mb-6">
              Прецизни CAD услуги за текстилната и шивашката индустрия. Файлове
              готови за производство — от дигитализиране до изработка на
              маркери.
            </p>

            {/* CAD systems badges */}
            <div className="flex flex-wrap gap-2">
              {["Lectra", "Gerber", "Optitex"].map((s) => (
                <span
                  key={s}
                  className="font-mono text-[9px] tracking-[0.15em] uppercase px-2 py-1 rounded"
                  style={{
                    background: "rgba(30,61,122,0.4)",
                    border: "1px solid #162d5e",
                    color: "#3a5180",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <div className="overline-label mb-5">{group}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#3a5180] hover:text-[#6b85b8] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid #0f1d3a" }}
        >
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#3a5180]">
            © {new Date().getFullYear()} LS Pattern Systems · Всички права запазени
          </span>
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-amber"
              style={{ background: "#f5a623" }}
            />
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#3a5180]">
              CAD Услуги · България
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
