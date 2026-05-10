export function Hero() {
  return (
    <section id="top" className="relative pt-36 md:pt-44 pb-24 md:pb-32 overflow-hidden">
      <div className="mx-auto w-[min(94%,1280px)] grid grid-cols-12 gap-8 md:gap-10 items-end">
        {/* LEFT — Editorial split, oversized serif */}
        <div className="col-span-12 lg:col-span-7">
          <div className="rise inline-flex items-center gap-2 rounded-full bg-[color:var(--oxblood)]/[0.06] ring-1 ring-[color:var(--oxblood)]/15 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxblood)]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[color:var(--oxblood)]" />
            810 57th Street, East Sacramento
          </div>

          <h1 className="rise rise-d1 serif-display mt-6 text-[clamp(3.4rem,9vw,7.6rem)] leading-[0.92] tracking-[-0.02em] text-[color:var(--ink)] font-light">
            Twenty-two<br/>
            <span className="italic font-medium text-[color:var(--oxblood)]">years</span>{" "}
            <span className="text-[color:var(--ink-soft)] font-light">of</span><br/>
            honest<br/>
            <span className="font-normal">repair work.</span>
          </h1>

          <div className="rise rise-d2 mt-10 max-w-xl space-y-5 text-[17px] leading-[1.65] text-[color:var(--ink-soft)]">
            <p>
              Nhon Quach opened the bay doors at 810 57th Street in 2003. Two
              decades later, you are usually greeted by Diana at the front desk —
              and she will know your name, your car, and what was last done to it.
            </p>
            <p className="italic text-[color:var(--ink-muted)]">
              That is the entire business model.
            </p>
          </div>

          <div className="rise rise-d3 mt-10 flex flex-wrap items-center gap-3">
            <a
              href="tel:+19164544211"
              className="group flex items-center gap-2 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] pl-6 pr-1.5 py-2.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[color:var(--oxblood)] active:scale-[0.98]"
            >
              <span className="text-[15px] tracking-tight">Call (916) 454-4211</span>
              <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--cream)]/15 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
            <a
              href="#visit"
              className="rounded-full px-6 py-3 text-[14px] uppercase tracking-[0.18em] text-[color:var(--ink-soft)] ring-1 ring-[color:var(--hairline)] hover:ring-[color:var(--ink)] hover:text-[color:var(--ink)] transition-all duration-300"
            >
              Plan a visit →
            </a>
          </div>
        </div>

        {/* RIGHT — Asymmetrical bento of trust signals (Double-Bezel cards) */}
        <div className="col-span-12 lg:col-span-5 grid grid-cols-6 gap-3 md:gap-4 mt-4 lg:mt-0">
          {/* Big — rating */}
          <Bezel className="col-span-6 sm:col-span-4 row-span-2 rise rise-d2">
            <div className="px-7 py-7 flex flex-col h-full justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--ink-muted)]">Google reviews</div>
                <div className="serif-display mt-3 text-[5.5rem] leading-none font-light text-[color:var(--ink)]">
                  4.6<span className="text-[color:var(--oxblood)] font-normal">★</span>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div className="text-[13px] text-[color:var(--ink-soft)] italic max-w-[14ch] leading-snug">
                  113 verified neighbours, 22 years and counting.
                </div>
                <div className="serif-display text-3xl text-[color:var(--ink)]">113</div>
              </div>
            </div>
          </Bezel>

          {/* Year span */}
          <Bezel className="col-span-3 sm:col-span-2 rise rise-d3">
            <div className="px-5 py-6 h-full flex flex-col justify-center">
              <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">Open since</div>
              <div className="serif-display mt-2 text-3xl text-[color:var(--ink)]">2003</div>
              <div className="text-[11px] text-[color:var(--ink-muted)] mt-1">22 years on 57th</div>
            </div>
          </Bezel>

          {/* BAR */}
          <Bezel className="col-span-3 sm:col-span-2 rise rise-d4" tone="oxblood-tint">
            <div className="px-5 py-6 h-full flex flex-col justify-between">
              <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxblood)]">BAR licensed</div>
              <div>
                <div className="serif-display text-2xl text-[color:var(--ink)] tracking-tight">#234742</div>
                <div className="text-[11px] text-[color:var(--ink-muted)] mt-0.5">Smog Check Certified</div>
              </div>
            </div>
          </Bezel>

          {/* Owner card */}
          <Bezel className="col-span-6 sm:col-span-6 rise rise-d5" tone="dark">
            <div className="px-6 py-5 flex items-center gap-4">
              <div className="script text-5xl text-[color:var(--brass)] leading-none -mt-2">
                NQ &amp; DQ
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--cream)]/55">Owners on the floor</div>
                <div className="serif-display text-xl mt-1 text-[color:var(--cream)]">Nhon &amp; Diana Quach</div>
              </div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--cream)]/45 max-w-[10ch] text-right leading-snug">
                Husband &amp; wife
              </div>
            </div>
          </Bezel>
        </div>
      </div>

      {/* Hairline + scroll cue */}
      <div className="mx-auto w-[min(94%,1280px)] mt-20 md:mt-28">
        <div className="hr-fine" />
        <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">
          <span>Sacramento • Tahoe Park • Elmhurst</span>
          <span>Volume I • Spring 2026</span>
        </div>
      </div>
    </section>
  );
}

function Bezel({
  children,
  className = "",
  tone = "cream",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "cream" | "dark" | "oxblood-tint";
}) {
  const innerByTone: Record<string, string> = {
    cream: "bg-[color:var(--cream)]",
    dark: "bg-[color:var(--ink)] text-[color:var(--cream)]",
    "oxblood-tint": "bg-[oklch(0.95_0.02_30)]",
  };
  const shellByTone: Record<string, string> = {
    cream: "bg-[color:var(--bg-deep)]",
    dark: "bg-[color:var(--ink)]",
    "oxblood-tint": "bg-[oklch(0.92_0.04_25)]",
  };
  return (
    <div className={`rounded-[1.6rem] p-1 ring-1 ring-[color:var(--hairline)] ${shellByTone[tone]} ${className}`}>
      <div
        className={`rounded-[calc(1.6rem-0.25rem)] ring-1 ring-[color:var(--hairline)]/60 h-full overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] ${innerByTone[tone]}`}
      >
        {children}
      </div>
    </div>
  );
}
