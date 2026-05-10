export function Visit() {
  return (
    <section id="visit" className="py-28 md:py-40 bg-[color:var(--ink)] text-[color:var(--cream)] relative overflow-hidden">
      <div className="mx-auto w-[min(94%,1280px)] grid grid-cols-12 gap-12 md:gap-16">
        <div className="col-span-12 md:col-span-7">
          <div className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--brass)]">— Plan a visit</div>
          <h2 className="serif-display mt-5 text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-light">
            Drop the keys.<br/>
            <span className="italic font-normal text-[color:var(--brass)]">We&rsquo;ll do the rest.</span>
          </h2>

          <a
            href="tel:+19164544211"
            className="group mt-12 inline-flex items-baseline gap-2 hover:text-[color:var(--brass)] transition-colors duration-500"
          >
            <span className="serif-display text-[clamp(3rem,8vw,6rem)] tracking-[-0.015em] font-light leading-none">
              (916) 454-4211
            </span>
            <span className="text-[14px] uppercase tracking-[0.28em] text-[color:var(--cream)]/55 group-hover:text-[color:var(--brass)]">
              Tap to call →
            </span>
          </a>

          <p className="mt-8 max-w-md text-[15px] leading-[1.7] text-[color:var(--cream)]/75 italic">
            Diana answers most calls. If she misses you, leave a name and a
            number — and what your car is doing. She will phone back the same
            day.
          </p>
        </div>

        <div className="col-span-12 md:col-span-5">
          <div className="rounded-[1.6rem] bg-[color:var(--cream)]/[0.04] ring-1 ring-[color:var(--cream)]/10 p-1">
            <div className="rounded-[calc(1.6rem-0.25rem)] bg-[color:var(--cream)]/[0.03] ring-1 ring-[color:var(--cream)]/5 p-7 md:p-8">
              <Row label="Address">810 57th Street<br/>Sacramento, CA 95819</Row>
              <Row label="Phone">
                <a href="tel:+19164544211" className="hover:text-[color:var(--brass)]">(916) 454-4211</a>
              </Row>
              <Row label="Hours">
                <span>Mon — Fri 8:00a — 5:30p</span>
                <br/>
                <span className="text-[color:var(--cream)]/55">Sat & Sun closed</span>
              </Row>
              <Row label="Owners">
                Nhon Quach<br/>Diana Quach
              </Row>
              <Row label="Licensed">
                BAR #234742<br/>Smog Check Certified Station
              </Row>
              <Row label="Service area" last>
                East Sacramento, Tahoe Park, Elmhurst, Greater Sacramento metro
              </Row>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=East+Sacto+Auto+Services&query_place_id=ChIJOQY9xWLamoAR8Fi1W5LWQBw"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 group inline-flex items-center gap-3 rounded-full bg-[color:var(--cream)] text-[color:var(--ink)] pl-6 pr-1 py-2 transition-all hover:bg-[color:var(--brass)] active:scale-[0.98]"
          >
            <span className="text-[13px] tracking-tight">Open in Google Maps</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children, last = false }: { label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`grid grid-cols-12 gap-3 py-4 ${last ? "" : "border-b border-[color:var(--cream)]/10"}`}>
      <div className="col-span-4 text-[10px] uppercase tracking-[0.28em] text-[color:var(--cream)]/45 pt-1">{label}</div>
      <div className="col-span-8 serif-display text-[15.5px] leading-[1.55] text-[color:var(--cream)]">{children}</div>
    </div>
  );
}
