import { Reveal } from "./Reveal";
import { Heart, Target, Sprout } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-cream-deep/50">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-[1fr_1.2fr] gap-14 items-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-brick font-semibold">About Us</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">
            A school built around <em className="text-forest not-italic">care</em>, curiosity and character.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            Our goal at Brilliant Higher Secondary School is to provide knowledge and
            guidance — and thereby create an environment that gently guides every student
            toward the path of success.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Heart, title: "Known", body: "Small classes so every child is seen and heard.", tone: "bg-brick text-primary-foreground" },
            { icon: Sprout, title: "Nurtured", body: "Trained faculty who mentor beyond textbooks.", tone: "bg-cream border border-border" },
            { icon: Target, title: "Brilliant", body: "A curriculum built for real, radiant futures.", tone: "bg-forest text-secondary-foreground" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className={`rounded-3xl p-6 h-full transition hover:-translate-y-1 hover:shadow-xl ${c.tone}`}>
                <c.icon className="h-7 w-7 mb-6" />
                <div className="font-display font-bold text-2xl">{c.title}</div>
                <p className={`mt-2 text-sm ${c.tone.includes("bg-cream") ? "text-muted-foreground" : "opacity-90"}`}>
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
