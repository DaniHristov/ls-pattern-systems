export function CTA() {
  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#040d22" }}
    >
      {/* Decorative gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,166,35,0.06) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none blueprint-grid opacity-40"
      />

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 hidden lg:block">
        <div className="absolute top-0 left-0 w-full h-px bg-[#f5a623]/30" />
        <div className="absolute top-0 left-0 h-full w-px bg-[#f5a623]/30" />
      </div>
      <div className="absolute bottom-8 right-8 w-16 h-16 hidden lg:block">
        <div className="absolute bottom-0 right-0 w-full h-px bg-[#f5a623]/30" />
        <div className="absolute bottom-0 right-0 h-full w-px bg-[#f5a623]/30" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Overline */}
        <div className="flex items-center gap-3 justify-center mb-6">
          <span className="block w-8 h-px bg-[#f5a623]/40" />
          <span className="overline-label">// Запазете Среща</span>
          <span className="block w-8 h-px bg-[#f5a623]/40" />
        </div>

        {/* Headline */}
        <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#dbe6ff] leading-[1.05] mb-6">
          Готови за{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #f5a623 0%, #f0b84a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Прецизен
          </span>
          <br />
          CAD Процес?
        </h2>

        <p className="text-[#6b85b8] text-lg leading-relaxed mb-12 max-w-xl mx-auto">
          Запазете безплатна консултация. Обсъдете проекта си и получете
          индивидуална оферта в рамките на 24 часа.
        </p>

        {/* Primary CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="/booking"
            className="btn-amber inline-flex items-center justify-center gap-3 px-10 py-4 text-sm font-mono tracking-[0.12em] uppercase"
          >
            <svg
              width="18"
              height="18"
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
            Запази Безплатна Консултация
          </a>
        </div>

        {/* Contact alternatives */}
        <div
          className="inline-grid grid-cols-1 sm:grid-cols-3 gap-0 rounded-xl overflow-hidden text-left"
          style={{ border: "1px solid #1e3d7a" }}
        >
          {[
            {
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 11.9a16 16 0 0 0 5 5l1.06-1.06a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 17.23z"/>
                </svg>
              ),
              label: "Телефон · Вайбър",
              value: "+359 88 757 7341",
              href: "tel:+359887577341",
            },
            {
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              ),
              label: "Имейл",
              value: "binka.hristova-ls@abv.bg",
              href: "mailto:binka.hristova-ls@abv.bg",
            },
            {
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              ),
              label: "Онлайн Среща",
              value: "cal.com/ls-pattern-systems",
              href: "/booking",
            },
          ].map((contact, i) => (
            <a
              key={i}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-start gap-3 px-6 py-5 transition-all duration-200 group"
              style={{
                background: "rgba(11,26,56,0.5)",
                borderRight: i < 2 ? "1px solid #1e3d7a" : "none",
              }}
            >
              <span
                className="text-[#4d9cf8] mt-0.5 shrink-0 group-hover:text-[#f5a623] transition-colors"
              >
                {contact.icon}
              </span>
              <div>
                <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#3a5180] mb-1">
                  {contact.label}
                </div>
                <div className="text-sm text-[#6b85b8] group-hover:text-[#dbe6ff] transition-colors truncate max-w-[180px]">
                  {contact.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
