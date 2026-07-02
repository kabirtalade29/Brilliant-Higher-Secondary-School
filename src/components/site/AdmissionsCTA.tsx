import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function AdmissionsCTA({ onApply }: { onApply: () => void }) {
  return (
    <section id="admissions" className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brick text-primary-foreground p-10 sm:p-16">
            <div aria-hidden className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div aria-hidden className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-forest/40 blur-3xl" />

            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" /> Admissions 2026–27 · Limited Seats
                </span>
                <h2 className="mt-5 font-display text-4xl sm:text-6xl font-black leading-[1.05]">
                  Enroll your child in a school that <em className="not-italic text-cream underline decoration-cream/40 underline-offset-4">truly knows them.</em>
                </h2>
                <p className="mt-5 text-white/85 max-w-xl text-lg">
                  Nursery to Class XII · Science, Commerce & IR streams. Apply in under two minutes — we'll get back within 24 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={onApply}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-brick px-8 py-4 font-bold text-lg shadow-2xl hover:-translate-y-1 transition"
                >
                  Apply Now <ArrowRight className="h-5 w-5" />
                </button>
                <a
                  href="tel:+917314092864"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-semibold hover:bg-white/10 transition"
                >
                  Call +91-731-409-2864
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
