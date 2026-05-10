"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#standards", label: "Standards" },
  { href: "#process", label: "Process" },
  { href: "#testimonials", label: "Customers" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        scrolled ? "pt-3" : "pt-6"
      }`}
    >
      <div
        className={`mx-auto w-[min(96%,1240px)] flex items-center justify-between rounded-full px-5 py-2 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? "bg-[color:var(--cream)]/85 ring-1 ring-[color:var(--hairline)] shadow-[0_8px_30px_-12px_rgba(60,20,15,0.15)]"
            : "bg-[color:var(--cream)]/40 ring-1 ring-[color:var(--hairline)]/60"
        }`}
      >
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="serif-display text-2xl font-medium tracking-tight text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--oxblood)]">
            East Sacto Auto
          </span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">
            Est. 2003
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-[12px] uppercase tracking-[0.18em] text-[color:var(--ink-soft)] hover:text-[color:var(--oxblood)] rounded-full hover:bg-[color:var(--oxblood)]/[0.06] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+19164544211"
          className="group flex items-center gap-2 rounded-full bg-[color:var(--oxblood)] text-[color:var(--cream)] pl-4 pr-1 py-1 transition-all duration-300 hover:bg-[color:var(--oxblood-deep)] active:scale-[0.98]"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] hidden sm:inline">Call</span>
          <span className="text-[13px] tracking-tight">(916) 454-4211</span>
          <span className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--cream)]/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
