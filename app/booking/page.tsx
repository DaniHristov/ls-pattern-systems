import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Запази Среща — LS Pattern Systems",
  description:
    "Запазете безплатна 30-минутна онлайн консултация за CAD услуги. Обсъдете проекта си и получете индивидуална оферта.",
};

const expectItems = [
  { title: "30 Минути", desc: "Безплатна онлайн среща" },
  { title: "Анализ", desc: "На вашия конкретен проект" },
  { title: "Оферта", desc: "Индивидуална, до 24 часа" },
  { title: "Без Обвързване", desc: "Без скрити такси" },
];

const faqItems = [
  {
    q: "Какво да подготвя за срещата?",
    a: "Кратко описание на проекта, снимки на кройките и желания формат на изхода (DXF, PLT, PDF, или специфичен за вашата CAD система).",
  },
  {
    q: "Колко време отнема един проект?",
    a: "Зависи от сложността. Стандартното дигитализиране отнема 1–3 работни дни. Градирането добавя още 1–2 дни. Бързи поръчки са възможни при необходимост.",
  },
  {
    q: "В кои формати доставяте файловете?",
    a: "DXF, PLT, PDF, AI, както и формати съвместими с Lectra, Gerber AccuMark, Optitex, Tukatech и StyleCAD.",
  },
  {
    q: "Работите ли с малки поръчки?",
    a: "Да. Обслужваме както индивидуални дизайнери и малки ателиета, така и големи производители и модни брандове.",
  },
  {
    q: "Как протича плащането?",
    a: "След одобрена оферта работим с авансово плащане или 50/50 за по-големи проекти. Издаваме фактура за всяка поръчка.",
  },
];

export default function BookingPage() {
  return (
    <>
      <Nav />
      <main
        className="min-h-screen pt-32 pb-20 blueprint-grid relative overflow-hidden"
        style={{ background: "#040d22" }}
      >
        {/* Radial gradient accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(245,166,35,0.06) 0%, transparent 60%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <div className="flex items-center gap-3 justify-center mb-5 animate-fade-up">
              <span className="block w-8 h-px bg-[#f5a623]/40" />
              <span className="overline-label">// Онлайн Резервация</span>
              <span className="block w-8 h-px bg-[#f5a623]/40" />
            </div>
            <h1 className="animate-fade-up delay-100 font-display font-black text-4xl md:text-5xl lg:text-6xl text-[#dbe6ff] leading-[1.05] mb-5">
              Запази{" "}
              <span className="gradient-text">Безплатна</span>
              <br />
              Консултация
            </h1>
            <p className="animate-fade-up delay-200 text-[#6b85b8] text-lg leading-relaxed">
              30-минутна онлайн среща за обсъждане на вашия проект и
              индивидуална оферта. Без обвързване.
            </p>
          </div>

          {/* Booking grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            {/* Cal.com iframe — takes 2 cols */}
            <div className="lg:col-span-2 animate-fade-up delay-300">
              <div
                className="rounded-xl overflow-hidden border bg-white relative"
                style={{ borderColor: "#1e3d7a" }}
              >
                {/* Faux browser bar */}
                <div
                  className="px-4 py-2.5 flex items-center gap-2 border-b"
                  style={{
                    background: "#0f2046",
                    borderColor: "#1e3d7a",
                  }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#f5a623]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#4d9cf8] opacity-50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#6b85b8] opacity-30" />
                  </div>
                  <span className="font-mono text-[10px] text-[#6b85b8] tracking-[0.15em] uppercase ml-2 truncate">
                    cal.com / ls-pattern-systems
                  </span>
                </div>
                {/* Cal.com embed — заменете URL-а след регистрация в cal.com */}
                <iframe
                  src="https://cal.com/ls-pattern-systems"
                  className="w-full h-[720px] border-0 block"
                  title="Резервирай среща"
                />
              </div>
            </div>

            {/* Side info */}
            <div className="space-y-5 animate-fade-up delay-400">
              {/* What to expect */}
              <div
                className="rounded-xl p-6 border"
                style={{
                  background: "rgba(11,26,56,0.8)",
                  borderColor: "#1e3d7a",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="overline-label mb-5">// Какво да Очаквате</div>
                <ul className="space-y-3.5">
                  {expectItems.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <div
                        className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center font-mono text-[11px] font-medium"
                        style={{
                          background: "rgba(245,166,35,0.12)",
                          color: "#f5a623",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#dbe6ff] mb-0.5">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#6b85b8] leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct contact */}
              <div
                className="rounded-xl p-6 border"
                style={{
                  background: "rgba(11,26,56,0.8)",
                  borderColor: "#1e3d7a",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="overline-label mb-5">// Директен Контакт</div>
                <div className="space-y-2">
                  <a
                    href="tel:+359887577341"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0f2148] transition-colors group"
                  >
                    <div
                      className="w-9 h-9 rounded-md flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(77,156,248,0.12)",
                        color: "#4d9cf8",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 11.9a16 16 0 0 0 5 5l1.06-1.06a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 17.23z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#3a5180] mb-0.5">
                        Телефон / Viber
                      </div>
                      <div className="text-sm text-[#dbe6ff] group-hover:text-[#f5a623] transition-colors">
                        +359 88 757 7341
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:binka.hristova-ls@abv.bg"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0f2148] transition-colors group"
                  >
                    <div
                      className="w-9 h-9 rounded-md flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(77,156,248,0.12)",
                        color: "#4d9cf8",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#3a5180] mb-0.5">
                        Имейл
                      </div>
                      <div className="text-sm text-[#dbe6ff] group-hover:text-[#f5a623] transition-colors truncate">
                        binka.hristova-ls@abv.bg
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Back to home */}
              <a
                href="/"
                className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] uppercase text-[#6b85b8] hover:text-[#f5a623] transition-colors px-2"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Обратно към Началната
              </a>
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 justify-center mb-10">
              <span className="block w-8 h-px bg-[#f5a623]/40" />
              <span className="overline-label">// Често Задавани Въпроси</span>
              <span className="block w-8 h-px bg-[#f5a623]/40" />
            </div>
            <div className="space-y-3">
              {faqItems.map((item, i) => (
                <details
                  key={i}
                  className="rounded-xl border p-5 group"
                  style={{
                    background: "rgba(11,26,56,0.6)",
                    borderColor: "#1e3d7a",
                  }}
                >
                  <summary className="cursor-pointer flex items-center justify-between gap-4 list-none">
                    <span className="font-display font-semibold text-base text-[#dbe6ff]">
                      {item.q}
                    </span>
                    <span className="text-[#f5a623] transition-transform group-open:rotate-45 font-mono text-2xl leading-none shrink-0 select-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-[#6b85b8] leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
