export function Heritage() {
  return (
    <section aria-label="Year span" className="py-24 md:py-32 bg-[color:var(--bg-deep)] border-y border-[color:var(--hairline)]">
      <div className="mx-auto w-[min(94%,1280px)]">
        <div className="text-center text-[11px] uppercase tracking-[0.32em] text-[color:var(--oxblood)]">— A neighbourhood institution</div>

        <div className="mt-10 grid grid-cols-12 items-center gap-6 md:gap-10">
          <div className="col-span-5 md:col-span-3 text-center md:text-right">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">Bay doors opened</div>
            <div className="serif-display text-[clamp(4rem,12vw,9rem)] leading-none font-light text-[color:var(--ink)]">2003</div>
          </div>

          <div className="col-span-2 md:col-span-6 flex flex-col items-center justify-center gap-3">
            <div className="hidden md:block w-full hr-fine" />
            <div className="md:hidden h-full w-px bg-[color:var(--hairline)] mx-auto" />
            <div className="serif-display italic text-[color:var(--oxblood)] text-2xl md:text-3xl">
              twenty-two years
            </div>
            <div className="hidden md:block w-full hr-fine" />
          </div>

          <div className="col-span-5 md:col-span-3 text-center md:text-left">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">Today</div>
            <div className="serif-display text-[clamp(4rem,12vw,9rem)] leading-none font-light text-[color:var(--oxblood)]">2025</div>
          </div>
        </div>

        <div className="mt-12 max-w-2xl mx-auto text-center text-[15px] leading-[1.7] text-[color:var(--ink-soft)] italic">
          Same address. Same family. Same handful of long-time mechanics.
          The cars on the lifts have changed. The way we explain them, mostly,
          has not.
        </div>
      </div>
    </section>
  );
}
