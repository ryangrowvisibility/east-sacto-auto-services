import { SectionHead } from "./Services";

const steps = [
  {
    n: "01",
    title: "Drop the keys with Diana.",
    body: "Either by phone the day before, or in person on the morning of. Five-minute intake. We write down what you noticed and when you noticed it.",
    span: "5 min",
  },
  {
    n: "02",
    title: "Diagnostic in the bay.",
    body: "Nhon or one of the senior techs puts the car on the lift. Codes are read, fluids checked, brakes pulled and inspected by hand. No guesswork.",
    span: "30 — 90 min",
  },
  {
    n: "03",
    title: "A written estimate, before any wrench moves.",
    body: "You get a phone call with what we found, what it costs, what's optional, and what's safe to defer. Nothing happens without your okay.",
    span: "Phone call",
  },
  {
    n: "04",
    title: "The work — clean, slow when it needs to be.",
    body: "Most repair days are same-day. We will not rush a brake job or a transmission service to free up a bay. The car stays here until it is right.",
    span: "Same day · usually",
  },
  {
    n: "05",
    title: "Walked through the invoice, item by item.",
    body: "Diana walks you through the invoice when you collect the keys. Old parts shown if asked. Receipts emailed if you want them. You leave knowing exactly what was done.",
    span: "10 min",
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-[color:var(--bg)]">
      <div className="mx-auto w-[min(94%,1180px)]">
        <SectionHead
          eyebrow="From dropping the keys to driving away"
          title={
            <>
              Five steps. <span className="italic font-medium text-[color:var(--oxblood)]">No surprises.</span>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-2">
          {steps.map((s) => (
            <div key={s.n} className="col-span-12 grid grid-cols-12 gap-x-6 group">
              <div className="col-span-2 md:col-span-1 pt-7">
                <div className="serif-display text-[2rem] md:text-[2.4rem] text-[color:var(--oxblood)] font-light leading-none">{s.n}</div>
              </div>
              <div className="col-span-10 md:col-span-9 py-7 border-t border-[color:var(--hairline)]">
                <h3 className="serif-display text-[1.6rem] md:text-[1.8rem] leading-tight text-[color:var(--ink)] font-medium">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[color:var(--ink-soft)] max-w-[58ch]">{s.body}</p>
              </div>
              <div className="col-span-12 md:col-span-2 py-7 border-t md:border-t border-transparent md:border-[color:var(--hairline)] md:text-right">
                <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">Time</div>
                <div className="serif-display italic text-[color:var(--ink)] mt-1.5">{s.span}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 hr-fine" />
        <p className="mt-6 text-center text-[13px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">
          The shop has been doing it this way since 2003. We don&rsquo;t plan to change it.
        </p>
      </div>
    </section>
  );
}
