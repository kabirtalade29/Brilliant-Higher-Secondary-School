import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    name: "Anjali Verma",
    role: "Parent",
    text: "Brilliant feels like family. My daughter walks in excited every morning — that says everything.",
  },
  {
    name: "Rohan Sharma",
    role: "Alumnus, 2019",
    text: "The teachers pushed me to think, not just memorise. I carry that mindset into engineering college today.",
  },
  {
    name: "Priya Nair",
    role: "Parent",
    text: "Discipline with warmth. Modern facilities with old-school values. A rare combination in Indore.",
  },
  {
    name: "Aditya Rao",
    role: "Student, XII Science",
    text: "From smart classrooms to the biology lab, everything supports how I actually learn best.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = items[i];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-semibold">Testimonials</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
              In parents' <em className="text-forest not-italic">own words.</em>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14 relative rounded-[2rem] bg-card border border-border p-10 sm:p-14 shadow-xl">
            <Quote className="h-14 w-14 text-brick/20 absolute top-8 left-8" />
            <p className="relative font-display text-2xl sm:text-3xl leading-snug text-foreground/90">
              "{t.text}"
            </p>
            <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="font-bold text-lg">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setI((v) => (v - 1 + items.length) % items.length)}
                  className="h-11 w-11 grid place-items-center rounded-full border border-border hover:bg-cream-deep transition"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setI((v) => (v + 1) % items.length)}
                  className="h-11 w-11 grid place-items-center rounded-full bg-brick text-primary-foreground hover:-translate-y-0.5 transition"
                  aria-label="Next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="mt-6 flex gap-1.5">
              {items.map((_, k) => (
                <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-brick" : "w-4 bg-border"}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
