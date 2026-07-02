import { useReveal, useCounter } from "@/hooks/use-reveal";

const stats = [
  { n: 10000, suffix: "+", label: "Alumni across India" },
  { n: 1000, suffix: "+", label: "Current students" },
  { n: 20, suffix: "", label: "School transport vehicles" },
  { n: 60, suffix: "+", label: "Qualified teachers" },
];

function Stat({ n, suffix, label }: { n: number; suffix: string; label: string }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const val = useCounter(n, 1800, shown);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl sm:text-6xl font-black tracking-tight text-brick">
        {val.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="py-20 border-y border-border bg-cream">
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>
    </section>
  );
}
