export function RatingStrip() {
  return (
    <section aria-label="Reputation strip" className="border-y border-[color:var(--hairline)] bg-[color:var(--cream)]/50">
      <div className="mx-auto w-[min(94%,1280px)] py-6 grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0">
        <Cell label="Google rating" value="4.6 / 5" detail="113 reviews" />
        <Cell label="Smog Check" value="Certified" detail="BAR #234742" />
        <Cell label="On 57th Street" value="Since 2003" detail="Same family, same address" />
        <Cell label="Repeat customers" value="≈ 70%" detail="By Diana's count" />
      </div>
    </section>
  );
}

function Cell({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="flex flex-col items-center md:items-start md:pl-8 md:border-l md:first:border-l-0 border-[color:var(--hairline)] text-center md:text-left">
      <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ink-muted)]">{label}</div>
      <div className="serif-display mt-1.5 text-2xl text-[color:var(--ink)]">{value}</div>
      <div className="text-[12px] text-[color:var(--ink-muted)] mt-0.5 italic">{detail}</div>
    </div>
  );
}
