import { SectionHead } from "./Services";

export function Standards() {
  return (
    <section id="standards" className="relative py-28 md:py-40 bg-[color:var(--ink)] text-[color:var(--cream)] overflow-hidden">
      {/* faint marginalia */}
      <div className="absolute inset-y-0 left-0 w-px bg-[color:var(--cream)]/10" />

      <div className="mx-auto w-[min(94%,1180px)] grid grid-cols-12 gap-10 md:gap-12">
        <div className="col-span-12 md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--brass)]">— The standard</div>
          <h2 className="serif-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.0] tracking-[-0.015em] font-light">
            What you walk into,<br/>
            <span className="italic font-normal text-[color:var(--brass)]">in plain words.</span>
          </h2>

          <div className="mt-10 hr-fine opacity-30" />
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 text-[13px]">
            <Pin label="Mon — Fri" value="8:00a — 5:30p" />
            <Pin label="Sat — Sun" value="Closed" />
            <Pin label="BAR Lic." value="#234742" />
            <Pin label="Smog Check" value="Certified" />
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 md:pl-10 md:border-l border-[color:var(--cream)]/10">
          <div className="space-y-8 text-[18px] leading-[1.65] text-[color:var(--cream)]/90">
            <p className="text-[24px] md:text-[28px] leading-[1.4] text-[color:var(--cream)] serif-display italic font-light">
              &ldquo;Nhon will tell you what your car needs and nothing else.
              He&rsquo;s done that since the doors opened in 2003. We&rsquo;re not interested
              in changing.&rdquo;
            </p>
            <div className="hr-fine opacity-30" />
            <p>
              The shop is on a corner of 57th Street that has not changed much
              in twenty-two years. The bays are clean, the coffee is hot, the
              floor is busy. Mr. Quach runs the diagnostic side. Diana keeps
              the schedule, the records, and the names. The work is done by
              people who have been at this address long enough to know your
              second car.
            </p>
            <p>
              Every estimate is written down before the work begins. Every
              repair is photographed if it matters. If the dealer quoted you
              double, the explanation is usually that they have a parts target
              and we have a neighbour who already came in last Tuesday.
            </p>
            <p>
              We do not upsell. We do not invent a problem. And if the right
              answer is &ldquo;you don&rsquo;t need this yet,&rdquo; that is what
              the invoice will say.
            </p>
          </div>

          <div className="mt-12 inline-flex items-center gap-3">
            <div className="script text-[3.5rem] text-[color:var(--brass)] leading-none">Nhon Quach</div>
            <div className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--cream)]/55 pl-3 border-l border-[color:var(--cream)]/15">
              Owner / Diagnostic lead
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pin({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--cream)]/45">{label}</div>
      <div className="serif-display text-[1.05rem] mt-0.5">{value}</div>
    </div>
  );
}
