import { ArrowRight, Sparkles, Play } from "lucide-react";
import heroImg from "@/assets/hero-students.jpg";
import { Reveal } from "./Reveal";

export function Hero({ onApply }: { onApply: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brick/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-32 h-96 w-96 rounded-full bg-forest/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 lg:pt-20 lg:pb-32 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brick/20 bg-brick/5 text-brick px-4 py-1.5 text-xs sm:text-sm font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Admissions 2026–27 Open · Limited Seats
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display font-black text-[clamp(2.4rem,6vw,5.2rem)] leading-[1.02] tracking-tight">
              Where every child is
              <br />
              known, <span className="text-brick italic">nurtured</span>
              <br />
              and <span className="text-forest italic">brilliant</span>.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl">
              A co-educational, English-medium MP Board school in the heart of Indore.
              From Nursery to Class XII — with Science, Commerce and IP streams,
              smart classrooms, a working biology lab, martial arts and a genuine 1:1 focus on every learner.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onApply}
                className="group inline-flex items-center gap-2 rounded-full bg-brick text-primary-foreground px-7 py-3.5 font-semibold shadow-lg shadow-brick/20 hover:shadow-xl hover:-translate-y-0.5 transition"
              >
                Enquire about admission
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </button>
              <a
                href="#academics"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-cream px-7 py-3.5 font-semibold hover:bg-cream-deep transition"
              >
                <Play className="h-4 w-4 text-forest" />
                Explore academics
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-border/60 pt-8 max-w-md">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-black text-brick">Nursery–XII</div>
                <div className="text-xs text-muted-foreground mt-0.5">All grades</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-black text-forest">1:1</div>
                <div className="text-xs text-muted-foreground mt-0.5">Student focus</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-black text-brick">3</div>
                <div className="text-xs text-muted-foreground mt-0.5">XI–XII streams</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative w-full flex justify-center lg:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brick/20 to-forest/20 blur-2xl" />
            <img
              src={heroImg}
              width={1024}
              height={1024}
              alt="Brilliant Higher Secondary School students in a classroom in Indore"
              className="relative h-full w-full object-cover rounded-[2.5rem] shadow-2xl"
            />

            {/* floating cards */}
            <div className="absolute -left-2 sm:-left-10 top-8 rounded-2xl bg-cream shadow-xl border border-border px-4 py-3 animate-float">
              <div className="text-xs text-muted-foreground">Established 1973</div>
              <div className="font-display font-bold text-base sm:text-lg text-brick">MP Board Affiliated</div>
            </div>
            <div className="absolute -right-2 sm:-right-4 bottom-10 rounded-2xl bg-forest text-secondary-foreground shadow-xl px-4 py-3 animate-float" style={{ animationDelay: "1s" }}>
              <div className="text-[11px] opacity-80 uppercase tracking-wider">Now Enrolling</div>
              <div className="font-display font-bold text-sm sm:text-base">Session 2026–27</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
