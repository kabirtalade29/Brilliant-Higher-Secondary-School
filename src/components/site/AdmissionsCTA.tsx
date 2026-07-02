import { Sparkles, ArrowRight, Phone, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

export function AdmissionsCTA({ onApply }: { onApply: () => void }) {
  const steps = [
    {
      num: "01",
      title: "Enquire",
      desc: "Call or email us and share your child's grade of interest.",
    },
    {
      num: "02",
      title: "Campus visit",
      desc: "Meet the team, tour the classrooms and see a lesson in progress.",
    },
    {
      num: "03",
      title: "Interaction",
      desc: "A friendly interaction with the child and parents.",
    },
    {
      num: "04",
      title: "Confirm seat",
      desc: "Complete the paperwork and secure the seat for 2026–27.",
    },
  ];

  return (
    <section id="admissions" className="py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end mb-16 border-b border-border/60 pb-10">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">Session 2026–27 · Limited seats</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              Admissions are open, from Nursery to Class XII.
            </h2>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              Seats fill quickly for the incoming session. Speak with our admissions team to check availability for your child's grade and book a campus visit.
            </p>
          </Reveal>
          
          <Reveal delay={100} className="flex flex-wrap gap-4 lg:justify-end">
            <a
              href="tel:+919244092864"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold hover:bg-cream-deep transition text-ink shadow-sm"
            >
              <Phone className="h-4 w-4 text-brick" />
              +91 92440-92864
            </a>
            <a
              href="mailto:info@brilliantschool.net"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold hover:bg-cream-deep transition text-ink shadow-sm"
            >
              <Mail className="h-4 w-4 text-forest" />
              info@brilliantschool.net
            </a>
          </Reveal>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 80}>
              <div className="relative p-8 rounded-3xl bg-cream-deep/20 border border-border/50 h-full flex flex-col justify-between group hover:border-brick/30 hover:bg-cream-deep/30 transition">
                <div>
                  <div className="font-display text-4xl font-black text-brick/20 group-hover:text-brick/40 transition leading-none">
                    {s.num}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Admissions CTA Banner */}
        <Reveal delay={200}>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brick text-primary-foreground p-10 sm:p-16">
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-forest/40 blur-3xl" />

            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" /> Admissions 2026–27 Open
                </span>
                <h2 className="mt-5 font-display text-4xl sm:text-6xl font-black leading-[1.05]">
                  Enroll your child in a school that <em className="not-italic text-cream underline decoration-cream/40 underline-offset-4">truly knows them.</em>
                </h2>
                <p className="mt-5 text-white/85 max-w-xl text-base sm:text-lg">
                  Nursery to Class XII · Science, Commerce & IP streams. Apply in under two minutes — we'll get back within 24 hours.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={onApply}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-brick px-8 py-4 font-bold text-lg shadow-2xl hover:-translate-y-1 transition"
                >
                  Enquire about admission <ArrowRight className="h-5 w-5 animate-pulse" />
                </button>
                <a
                  href="tel:+919244092864"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-semibold hover:bg-white/10 transition"
                >
                  Call +91 92440-92864
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
