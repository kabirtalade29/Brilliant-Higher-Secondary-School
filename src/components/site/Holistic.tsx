import { Reveal } from "./Reveal";
import { BookOpen, Award, Activity, Music, Mic, UserCheck } from "lucide-react";

export function Holistic() {
  const pillars = [
    {
      icon: BookOpen,
      title: "Academics",
      desc: "Concept-first teaching, small sections, and continuous mentoring.",
      color: "border-brick/30 hover:border-brick",
      iconColor: "text-brick",
    },
    {
      icon: Award,
      title: "Martial Arts",
      desc: "Structured martial-arts training that builds discipline and grit.",
      color: "border-forest/30 hover:border-forest",
      iconColor: "text-forest",
    },
    {
      icon: Activity,
      title: "Sports",
      desc: "Team and individual sport as part of the weekly rhythm — not an afterthought.",
      color: "border-brick/30 hover:border-brick",
      iconColor: "text-brick",
    },
    {
      icon: Music,
      title: "Music & Arts",
      desc: "Space to sing, play and perform — because expression matters.",
      color: "border-forest/30 hover:border-forest",
      iconColor: "text-forest",
    },
    {
      icon: Mic,
      title: "Personality Development",
      desc: "Public speaking, etiquette and leadership woven into the timetable.",
      color: "border-brick/30 hover:border-brick",
      iconColor: "text-brick",
    },
    {
      icon: UserCheck,
      title: "1:1 Student Focus",
      desc: "Teachers who know each child by name, strengths and challenges.",
      color: "border-forest/30 hover:border-forest",
      iconColor: "text-forest",
    },
  ];

  return (
    <section className="py-24 bg-cream-deep/20 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">Holistic Development</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              Six pillars that shape a Brilliant student.
            </h2>
          </Reveal>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className={`rounded-3xl border ${p.color} bg-card p-8 h-full transition hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between`}>
                <div>
                  <div className={`h-12 w-12 rounded-2xl bg-cream-deep/50 flex items-center justify-center ${p.iconColor} mb-6`}>
                    <p.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
