const services = [
  {
    n: "I",
    title: "Smog Check Certified Station",
    body: "BAR-licensed inspections done in-bay. Pass the test the first time, or we walk you through exactly what your car needs to clear it.",
    tag: "Certified",
  },
  {
    n: "II",
    title: "Smog Failure Repair",
    body: "Failed your smog at another shop? Bring it here. Diagnostics that explain why, and a written estimate before any wrench moves.",
    tag: "Specialty",
  },
  {
    n: "III",
    title: "Brake Service",
    body: "Pads, rotors, lines, fluid flush. Full brake inspection on every visit — even when you came in for an oil change.",
    tag: "Safety",
  },
  {
    n: "IV",
    title: "Transmission Work",
    body: "Service, fluid exchange, and diagnostic-led repair on automatic and manual transmissions for foreign and domestic vehicles.",
    tag: "Drivetrain",
  },
  {
    n: "V",
    title: "Engine Diagnostics",
    body: "Check-engine lights read properly. We give you the code, what it means, and the cheapest path to fixing it — never the other way around.",
    tag: "Diagnostic",
  },
  {
    n: "VI",
    title: "Routine Maintenance",
    body: "Oil changes, filter swaps, fluid top-offs, scheduled-service intervals. The unglamorous work that keeps a car on the road for 200,000 miles.",
    tag: "Upkeep",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto w-[min(94%,1280px)]">
        <SectionHead
          eyebrow="Six things, done well"
          title={
            <>
              The whole shop in <span className="italic font-medium text-[color:var(--oxblood)]">six bays.</span>
            </>
          }
          lede="Foreign and domestic. Smog and repair. Diagnostic and routine. The Quachs picked the work this neighbourhood actually needs and stopped trying to be everything to everyone."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <article
              key={s.n}
              className="group relative rounded-[1.4rem] bg-[color:var(--bg-deep)] p-1 ring-1 ring-[color:var(--hairline)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:ring-[color:var(--oxblood)]/40"
              style={{ animationDelay: `${80 * i}ms` }}
            >
              <div className="rounded-[calc(1.4rem-0.25rem)] bg-[color:var(--cream)] ring-1 ring-[color:var(--hairline)]/60 h-full p-7 flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="serif-display text-[2.4rem] leading-none text-[color:var(--oxblood)] font-light">
                    {s.n}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--ink-muted)] py-1 px-2 rounded-full bg-[color:var(--ink)]/[0.04]">
                    {s.tag}
                  </span>
                </div>
                <h3 className="serif-display mt-6 text-[1.55rem] leading-tight text-[color:var(--ink)] font-medium">
                  {s.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[color:var(--ink-soft)] flex-1">
                  {s.body}
                </p>
                <div className="mt-6 hr-fine opacity-60" />
                <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[color:var(--ink-muted)]">
                  <span>By appointment</span>
                  <a href="tel:+19164544211" className="text-[color:var(--oxblood)] hover:text-[color:var(--oxblood-deep)] transition-colors">
                    Call →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
}) {
  return (
    <div className="grid grid-cols-12 gap-8 items-end">
      <div className="col-span-12 md:col-span-7">
        <div className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--oxblood)]">— {eyebrow}</div>
        <h2 className="serif-display mt-4 text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.98] tracking-[-0.015em] text-[color:var(--ink)] font-light">
          {title}
        </h2>
      </div>
      {lede && (
        <div className="col-span-12 md:col-span-5">
          <p className="text-[15.5px] leading-[1.7] text-[color:var(--ink-soft)] md:pl-8 md:border-l border-[color:var(--hairline)] italic">
            {lede}
          </p>
        </div>
      )}
    </div>
  );
}
