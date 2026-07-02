import { Reveal } from "./Reveal";
import { Users, Sparkles, BookOpen, ShieldCheck } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-cream-deep/40">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">About the school</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
            A private English-medium school with a quiet reputation for character.
          </h2>
          <p className="mt-6 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Located at Khatiwala Tank near Tower Square in Indore, Brilliant Higher Secondary School has been educating children from Nursery to Class XII since 1973. Affiliated to the Madhya Pradesh Board of Education, our approach blends rigorous academics with sports, music, martial arts and personality development — because a great school builds people, not just marksheets.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Users,
              title: "Co-educational",
              body: "English-medium instruction from Nursery to XII with complete learning support.",
              tone: "bg-brick text-primary-foreground",
            },
            {
              icon: Sparkles,
              title: "1:1 Student Focus",
              body: "Small sections and dedicated attention for individual progress.",
              tone: "bg-cream border border-border text-ink",
            },
            {
              icon: BookOpen,
              title: "Smart Classrooms",
              body: "Activity-based learning with hands-on resources and smart technology.",
              tone: "bg-forest text-secondary-foreground",
            },
            {
              icon: ShieldCheck,
              title: "Character First",
              body: "Structured mentoring through arts, sports, martial arts and ethics.",
              tone: "bg-cream border border-border text-ink",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className={`rounded-3xl p-6 h-full transition hover:-translate-y-1 hover:shadow-xl ${c.tone}`}>
                <c.icon className="h-6 w-6 mb-5 text-current opacity-85" />
                <div className="font-display font-bold text-lg leading-tight">{c.title}</div>
                <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${c.tone.includes("bg-cream") ? "text-muted-foreground" : "opacity-90"}`}>
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mission, Vision, Values Section */}
        <div className="mt-20 border-t border-border/60 pt-16 grid md:grid-cols-3 gap-8">
          <Reveal delay={100}>
            <div className="p-8 rounded-3xl bg-cream border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brick">Our Purpose</span>
                <h3 className="mt-3 font-display text-2xl font-black text-ink">Mission</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Empower every child to think, create and lead with confidence.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="p-8 rounded-3xl bg-cream border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-forest">Our Aspiration</span>
                <h3 className="mt-3 font-display text-2xl font-black text-ink">Vision</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  To be Indore's most trusted school for holistic education.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="p-8 rounded-3xl bg-cream border border-border h-full flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brick font-bold">Our Pillars</span>
                <h3 className="mt-3 font-display text-2xl font-black text-ink">Values</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-semibold">
                  Discipline. Curiosity. Empathy. Excellence.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

