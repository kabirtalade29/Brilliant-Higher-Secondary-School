import { Reveal } from "./Reveal";
import campusImg from "@/assets/montessori.jpg";
import { Monitor, FlaskConical, Swords, ArrowRight } from "lucide-react";

export function Campus({ onVisit }: { onVisit: () => void }) {
  return (
    <section id="campus" className="py-24 bg-forest text-secondary-foreground relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:24px_24px]" />
      
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-14 items-center relative">
        {/* Left: Info & features */}
        <div className="space-y-8">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-secondary-foreground/80 font-bold">Campus & facilities</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight">
              A campus built for hands-on, activity-based learning.
            </h2>
          </Reveal>

          <div className="space-y-6">
            {[
              {
                icon: Monitor,
                title: "Smart Classrooms",
                desc: "Interactive boards and digital resources woven into everyday lessons.",
              },
              {
                icon: FlaskConical,
                title: "Biology Laboratory",
                desc: "A working, well-equipped lab where science is done, not just read.",
              },
              {
                icon: Swords,
                title: "Martial Arts & Sport",
                desc: "Discipline and confidence built on the mat and on the field.",
              },
            ].map((facility, i) => (
              <Reveal key={facility.title} delay={i * 80}>
                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    <facility.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{facility.title}</h3>
                    <p className="mt-1 text-sm text-secondary-foreground/80 leading-relaxed max-w-md">
                      {facility.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={250}>
            <button
              onClick={onVisit}
              className="group inline-flex items-center gap-2 rounded-full bg-brick text-primary-foreground px-7 py-3.5 font-semibold shadow-lg shadow-brick/20 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Visit the campus
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
            </button>
          </Reveal>
        </div>

        {/* Right: Image with floating badges */}
        <Reveal className="w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md sm:max-w-lg">
            <img
              src={campusImg}
              width={1024} height={1024} loading="lazy"
              alt="Brilliant Higher Secondary School Indore classroom and facilities"
              className="rounded-[2rem] shadow-2xl object-cover aspect-[4/5] w-full"
            />
            
            {/* Floating badges */}
            <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-4 rounded-2xl bg-brick text-primary-foreground px-5 py-4 shadow-xl">
              <div className="text-xs uppercase tracking-widest opacity-80 font-bold">Science Lab</div>
              <div className="font-display text-lg font-bold">Fully Equipped</div>
            </div>
            
            <div className="absolute top-8 -right-2 sm:-right-4 rounded-2xl bg-cream text-ink px-5 py-4 shadow-xl border border-border">
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold font-sans">Classrooms</div>
              <div className="font-display text-lg font-bold text-brick">100% Smart Class</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
