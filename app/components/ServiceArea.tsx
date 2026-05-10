import { SectionHead } from "./Services";

const areas = [
  "East Sacramento",
  "Tahoe Park",
  "Elmhurst",
  "Midtown Sacramento",
  "Land Park",
  "Curtis Park",
  "Oak Park",
  "Greater Sacramento metro",
];

export function ServiceArea() {
  return (
    <section aria-labelledby="service-area-heading" className="py-24 md:py-32">
      <div className="mx-auto w-[min(94%,1280px)] grid grid-cols-12 gap-10 md:gap-14 items-start">
        <div className="col-span-12 md:col-span-5">
          <div className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--oxblood)]">— Where the cars come from</div>
          <h2 id="service-area-heading" className="serif-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.0] tracking-[-0.015em] text-[color:var(--ink)] font-light">
            A neighbourhood<br/>
            <span className="italic font-medium text-[color:var(--oxblood)]">shop</span>, not a chain.
          </h2>
          <p className="mt-6 text-[15.5px] leading-[1.7] text-[color:var(--ink-soft)] max-w-md">
            Most of the cars on the lifts come from within fifteen blocks of
            57th Street. Some come further. The shop is on the corner — easy
            to drop off before work, easy to walk home from.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3">
            {areas.map((a) => (
              <li
                key={a}
                className="text-[13px] uppercase tracking-[0.18em] text-[color:var(--ink-soft)] py-1.5 border-b border-[color:var(--hairline)]/70 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--oxblood)]/70 flex-shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-7">
          <div className="rounded-[1.6rem] bg-[color:var(--bg-deep)] p-1 ring-1 ring-[color:var(--hairline)]">
            <div className="rounded-[calc(1.6rem-0.25rem)] overflow-hidden ring-1 ring-[color:var(--hairline)]/60 bg-[color:var(--cream)] aspect-[4/3] md:aspect-[5/4]">
              <iframe
                title="East Sacto Auto Services on the map"
                src="https://maps.google.com/maps?q=810%2057th%20St%2C%20Sacramento%2C%20CA%2095819&output=embed"
                className="w-full h-full block grayscale-[0.45] contrast-[1.05]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between text-[12px] uppercase tracking-[0.22em] text-[color:var(--ink-muted)]">
            <span>810 57th St, Sacramento, CA 95819</span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=East+Sacto+Auto+Services&query_place_id=ChIJOQY9xWLamoAR8Fi1W5LWQBw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--oxblood)] hover:text-[color:var(--oxblood-deep)]"
            >
              Get directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
