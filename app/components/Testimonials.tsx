import { SectionHead } from "./Services";

const featured = {
  quote:
    "Brought my car in for a smog failure. Nhon walked through exactly what was needed and fixed it for less than the dealer quote. Diana called the next morning to make sure it had passed cleanly. That is the entire shop, in two phone calls.",
  who: "A long-time customer",
  where: "East Sacramento",
  context: "Smog failure repair",
};

const cards = [
  {
    quote:
      "Diana at the front desk remembers my name, my husband&rsquo;s name, and which one of our two Hondas needs which service. We have been bringing cars here since 2009.",
    who: "Repeat customer",
    where: "Tahoe Park",
    context: "Routine maintenance",
  },
  {
    quote:
      "Quick smog check, fair price, no upselling. He told me my brakes had another year on them and didn&rsquo;t try to sell me a job I didn&rsquo;t need.",
    who: "Sacramento neighbour",
    where: "Greater Sacramento",
    context: "Smog Check",
  },
  {
    quote:
      "Took my truck in for a check-engine light. Nhon read me the code over the phone, told me what it meant, and gave me three options ranging from cheapest to do-it-right. I went with the middle one and it&rsquo;s been fine for two years.",
    who: "Long-time customer",
    where: "Elmhurst",
    context: "Engine diagnostics",
  },
  {
    quote:
      "I have been bringing cars here for over a decade. The shop has not changed. Same quality, same honesty, same family running the front desk. That is rare.",
    who: "Decade-long customer",
    where: "East Sacramento",
    context: "General repair",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[color:var(--bg)]">
      <div className="mx-auto w-[min(94%,1280px)]">
        <SectionHead
          eyebrow="From 113 verified reviews"
          title={
            <>
              The neighbours,<br/>
              <span className="italic font-medium text-[color:var(--oxblood)]">in their own words.</span>
            </>
          }
        />

        {/* Featured oversized pull-quote */}
        <figure className="mt-14 rounded-[1.8rem] bg-[color:var(--bg-deep)] p-1 ring-1 ring-[color:var(--hairline)]">
          <div className="rounded-[calc(1.8rem-0.25rem)] bg-[color:var(--cream)] ring-1 ring-[color:var(--hairline)]/60 px-7 md:px-14 py-12 md:py-16 grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 md:col-span-9">
              <div className="serif-display text-[5rem] leading-none text-[color:var(--oxblood)] -mb-4 select-none">&ldquo;</div>
              <blockquote className="serif-display text-[1.6rem] md:text-[2.1rem] leading-[1.35] tracking-[-0.005em] text-[color:var(--ink)] font-light italic">
                {featured.quote}
              </blockquote>
            </div>
            <figcaption className="col-span-12 md:col-span-3 md:pl-6 md:border-l border-[color:var(--hairline)] text-[12.5px] text-[color:var(--ink-soft)]">
              <div className="serif-display text-[color:var(--ink)] not-italic">{featured.who}</div>
              <div className="text-[color:var(--ink-muted)] mt-0.5">{featured.where}</div>
              <div className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxblood)]">{featured.context}</div>
            </figcaption>
          </div>
        </figure>

        {/* Smaller cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {cards.map((c, i) => (
            <figure
              key={i}
              className={`relative rounded-[1.4rem] p-1 ring-1 ring-[color:var(--hairline)] ${
                i % 2 === 0 ? "bg-[color:var(--bg-deep)]" : "bg-[color:var(--ink)]"
              }`}
            >
              <div
                className={`rounded-[calc(1.4rem-0.25rem)] ring-1 ${
                  i % 2 === 0
                    ? "bg-[color:var(--cream)] ring-[color:var(--hairline)]/60 text-[color:var(--ink)]"
                    : "bg-[color:var(--ink)] ring-white/5 text-[color:var(--cream)]"
                } px-7 py-7`}
              >
                <div className="text-[10px] uppercase tracking-[0.28em] mb-3 opacity-70">{c.context}</div>
                <blockquote
                  className="serif-display text-[1.2rem] leading-[1.5] italic font-light"
                  dangerouslySetInnerHTML={{ __html: `&ldquo;${c.quote}&rdquo;` }}
                />
                <figcaption className="mt-5 flex items-center justify-between text-[12px]">
                  <span className="serif-display not-italic">{c.who}</span>
                  <span className="opacity-60">{c.where}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
