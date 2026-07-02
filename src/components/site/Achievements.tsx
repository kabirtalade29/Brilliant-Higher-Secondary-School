import { Reveal } from "./Reveal";
import { Trophy, Star, Award, Lightbulb } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      year: "2024",
      icon: Trophy,
      title: "98% Board Success",
      desc: "Class X & XII achievers topped their subjects across Indore, securing outstanding scores.",
      color: "bg-brick text-primary-foreground",
    },
    {
      year: "2023",
      icon: Star,
      title: "State-Level Sports",
      desc: "Brilliant athletes qualified for MP state-level competitions in athletics and chess.",
      color: "bg-forest text-secondary-foreground",
    },
    {
      year: "2022",
      icon: Lightbulb,
      title: "Science Exhibition",
      desc: "Two major projects selected for the prestigious regional Inspire Science Manthan.",
      color: "bg-cream border border-border text-ink",
    },
    {
      year: "2021",
      icon: Award,
      title: "Cultural Excellence",
      desc: "Awarded 'Best Cultural School' at the Indore inter-school talent festival.",
      color: "bg-brick text-primary-foreground",
    },
  ];

  return (
    <section className="py-24 bg-cream border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-forest font-bold">Achievements</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              A track record we're quietly proud of.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 100}>
                <div className={`rounded-3xl p-8 h-full transition hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between ${item.color}`}>
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="font-display font-black text-3xl opacity-80">{item.year}</span>
                      <Icon className="h-6 w-6 opacity-90 text-current" />
                    </div>
                    <h3 className="font-display font-black text-xl mt-6 leading-tight">{item.title}</h3>
                    <p className={`mt-3 text-sm leading-relaxed ${item.color.includes("bg-cream") ? "text-muted-foreground" : "opacity-90"}`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
