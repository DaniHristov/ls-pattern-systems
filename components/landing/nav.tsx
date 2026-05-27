"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Процес", href: "#process" },
  { label: "Клиенти", href: "#testimonials" },
  { label: "Контакти", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060f24]/95 backdrop-blur-xl border-b border-[#1e3d7a]/40 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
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
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#6b85b8] hover:text-[#dbe6ff] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="/booking"
          className="hidden md:flex btn-amber px-5 py-2 text-xs font-mono tracking-[0.12em] uppercase items-center gap-2"
        >
          <span>Запази Среща</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-1 group"
          aria-label="Toggle menu"
        >
          <span className={`block h-px bg-[#dbe6ff] transition-all duration-200 ${menuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
          <span className={`block h-px bg-[#dbe6ff] transition-all duration-200 ${menuOpen ? "opacity-0" : "w-4"}`} />
          <span className={`block h-px bg-[#dbe6ff] transition-all duration-200 ${menuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="bg-[#06102a]/98 backdrop-blur-xl border-t border-[#1e3d7a]/40 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block font-mono text-xs tracking-[0.15em] uppercase text-[#6b85b8] hover:text-[#dbe6ff] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/booking"
            className="block btn-amber text-center px-4 py-2.5 text-xs font-mono tracking-[0.12em] uppercase mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Запази Среща
          </a>
        </div>
      </div>
    </nav>
  );
}
