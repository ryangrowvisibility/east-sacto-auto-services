export function Footer() {
  return (
    <footer className="border-t border-[color:var(--hairline)] bg-[color:var(--bg)] py-12">
      <div className="mx-auto w-[min(94%,1280px)] grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-6">
          <div className="serif-display text-2xl text-[color:var(--ink)] tracking-tight">
            East Sacto Auto Services
          </div>
          <div className="text-[12px] uppercase tracking-[0.22em] text-[color:var(--ink-muted)] mt-2">
            The Quach family · 810 57th Street · Sacramento, California
          </div>
        </div>

        <div className="col-span-6 md:col-span-3 text-[13px] text-[color:var(--ink-soft)]">
          <a href="tel:+19164544211" className="block hover:text-[color:var(--oxblood)] transition-colors">(916) 454-4211</a>
          <span className="block mt-1 text-[color:var(--ink-muted)]">Mon — Fri · 8:00a — 5:30p</span>
        </div>

        <div className="col-span-6 md:col-span-3 md:text-right text-[12px] uppercase tracking-[0.22em] text-[color:var(--ink-muted)]">
          BAR #234742 · Smog Certified
        </div>

        <div className="col-span-12 hr-fine mt-2" />

        <div className="col-span-12 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[11px] uppercase tracking-[0.22em] text-[color:var(--ink-muted)]">
          <span>© {new Date().getFullYear()} East Sacto Auto Services. Family-owned since 2003.</span>
          <span className="italic normal-case tracking-normal">&ldquo;We&rsquo;ll tell you what your car needs and nothing else.&rdquo;</span>
        </div>
      </div>
    </footer>
  );
}
