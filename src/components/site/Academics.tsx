import { Reveal } from "./Reveal";
import {
  Building2, GraduationCap, MonitorSmartphone, Trophy, Bus, Dumbbell,
} from "lucide-react";

const items = [
  { icon: Building2, title: "Modern Infrastructure", body: "A positive atmosphere that stimulates learners to achieve their best and encourages creative expression." },
  { icon: GraduationCap, title: "Qualified Faculty", body: "Experienced teachers who evolve every child's abilities and patiently clear every doubt." },
  { icon: MonitorSmartphone, title: "Computer Lab", body: "Hands-on digital literacy that connects students with the modernised world of tomorrow." },
  { icon: Trophy, title: "Competitive Exams", body: "Structured coaching that broadens knowledge and sharpens skills for a radiant future." },
  { icon: Bus, title: "Transportation", body: "A reliable, GPS-tracked bus fleet across Indore — safety is our first concern." },
  { icon: Dumbbell, title: "Physical Education", body: "\"Health values more than learning\" — we grow strong bodies alongside strong minds." },
];

export function Academics() {
  return (
    <section id="academics" className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-forest font-semibold">Academics & Facilities</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">
              Everything a child needs, <em className="text-brick not-italic">under one roof.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 100}>
              <article className="group h-full rounded-3xl bg-card border border-border p-7 transition hover:-translate-y-1.5 hover:shadow-2xl hover:border-brick/40">
                <div className="h-12 w-12 rounded-2xl bg-cream-deep grid place-items-center text-brick group-hover:bg-brick group-hover:text-primary-foreground transition">
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{it.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{it.body}</p>
                <div className="mt-6 text-sm font-semibold text-brick opacity-0 group-hover:opacity-100 transition">
                  Read more →
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
