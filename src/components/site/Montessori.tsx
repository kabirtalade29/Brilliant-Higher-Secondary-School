import montessori from "@/assets/montessori.jpg";
import { Reveal } from "./Reveal";
import { Baby } from "lucide-react";

export function Montessori() {
  return (
    <section id="campus" className="py-24 bg-forest text-secondary-foreground relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-14 items-center relative">
        <Reveal className="w-full flex justify-center lg:justify-start">
          <div className="relative w-full max-w-md sm:max-w-lg">
            <img
              src={montessori}
              width={1024} height={1024} loading="lazy"
              alt="Montessori classroom at Brilliant School Indore"
              className="rounded-[2rem] shadow-2xl object-cover aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-4 rounded-2xl bg-brick text-primary-foreground px-5 py-4 shadow-xl">
              <div className="text-xs uppercase tracking-widest opacity-80">Ages</div>
              <div className="font-display text-2xl font-bold">2½ – 5½</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <Baby className="h-3.5 w-3.5" /> Early Childhood
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold leading-tight">
            Informal education for our tiny tots.
          </h2>
          <p className="mt-6 text-lg text-white/80 leading-relaxed">
            Children of 2½ to 5½ years deserve a system of education that is more informal
            than formal. Our trained Montessori teachers care for their pupils even better
            than mothers.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed">
            Songs, nursery rhymes and motivational activities give every child the freedom to
            fully express their personality — frail, curious and completely known.
          </p>
          <a
            href="#admissions"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream text-forest px-6 py-3 font-semibold hover:-translate-y-0.5 transition shadow-lg"
          >
            Learn More
          </a>
        </Reveal>
      </div>
    </section>
  );
}
