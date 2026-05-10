"use client";

import { useState } from "react";
import { SectionHead } from "./Services";

const faqs = [
  {
    q: "Are you a licensed and certified smog station?",
    a: "Yes. We are a Smog Check Certified Station, BAR (Bureau of Automotive Repair) license #234742. We can run smog inspections, and if your car fails, we can do the repair work needed to get it through the test.",
  },
  {
    q: "Do I need an appointment?",
    a: "We strongly prefer one — phone the day before if you can. Walk-ins for short jobs (smog test, minor diagnostic) are usually fine, but appointments get the bay first.",
  },
  {
    q: "What kinds of cars do you service?",
    a: "Foreign and domestic. Most makes and most years. We do not specialize in exotics or heavy-duty diesel. If your car is something unusual, call (916) 454-4211 first and we will tell you honestly whether we are the right shop.",
  },
  {
    q: "Will I get a written estimate before any work begins?",
    a: "Always. Diana or Nhon will phone you with what we found, what it costs, what is optional, and what can safely wait. Nothing happens on your car without your say-so.",
  },
  {
    q: "What areas do you serve?",
    a: "The shop is at 810 57th Street in East Sacramento. Most of our regulars come from East Sacramento, Tahoe Park, Elmhurst, Midtown, Land Park, Curtis Park, and Oak Park — but we do not turn anyone away based on a zip code.",
  },
  {
    q: "Do you offer warranties on your work?",
    a: "Yes — standard parts-and-labor warranty on most repairs. Specifics depend on the part, the manufacturer, and the job. Diana will write the warranty terms on your invoice when you collect the car.",
  },
  {
    q: "What are your hours?",
    a: "Monday through Friday, 8:00 AM to 5:30 PM. Closed Saturday and Sunday. The shop has been on this schedule since 2003 — it gives the family time at home and the techs time to do the work properly.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32 bg-[color:var(--bg-deep)] border-y border-[color:var(--hairline)]">
      <div className="mx-auto w-[min(94%,1080px)]">
        <SectionHead
          eyebrow="The questions before you call"
          title={
            <>
              Answered, <span className="italic font-medium text-[color:var(--oxblood)]">in advance.</span>
            </>
          }
        />

        <div className="mt-14 divide-y divide-[color:var(--hairline)] border-y border-[color:var(--hairline)]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group w-full flex items-start justify-between gap-6 py-6 md:py-7 text-left transition-colors duration-300 hover:bg-[color:var(--cream)]/40 px-1"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-start gap-5">
                    <span className="serif-display text-[1.25rem] text-[color:var(--oxblood)] font-light w-8 flex-shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="serif-display text-[1.25rem] md:text-[1.4rem] leading-snug text-[color:var(--ink)] font-medium">
                      {f.q}
                    </span>
                  </span>
                  <span
                    className={`mt-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-[color:var(--hairline)] bg-[color:var(--cream)] flex-shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen ? "rotate-45 bg-[color:var(--oxblood)] ring-[color:var(--oxblood)]" : ""
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 1V13M1 7H13"
                        stroke={isOpen ? "var(--cream)" : "currentColor"}
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-7" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="pl-13 md:pl-14 pr-12 text-[15.5px] leading-[1.7] text-[color:var(--ink-soft)] italic max-w-[64ch]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[13px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">
          Still wondering? Call <a href="tel:+19164544211" className="text-[color:var(--oxblood)]">(916) 454-4211</a>.
        </p>
      </div>
    </section>
  );
}
