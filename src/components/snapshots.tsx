/** The "snapshot" stat cards from the 12-3-26 updates (Home and Services). */
const snapshots = [
  { lead: "Assist", value: "1,000+", tail: ["families", "per year"] },
  { lead: "Advised", value: "700+", tail: ["First Homebuyers", "since 1989"] },
];

export function Snapshots({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {snapshots.map((s) => (
        <div
          key={s.value}
          className="flex flex-col items-center rounded-3xl bg-sand/70 px-6 py-8 text-center font-display font-bold"
        >
          <dt className="sr-only">
            {s.lead} {s.value} {s.tail.join(" ")}
          </dt>
          <dd aria-hidden="true" className="flex flex-col items-center">
            <span className="text-2xl text-brand sm:text-3xl">{s.lead}</span>
            <span className="text-5xl leading-tight text-red sm:text-6xl">{s.value}</span>
            {s.tail.map((t) => (
              <span key={t} className="text-2xl leading-tight text-brand sm:text-3xl">
                {t}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
