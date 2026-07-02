import science from "@/assets/science-exhibition.jpg";
import dance from "@/assets/dance-music.jpg";
import gala from "@/assets/annual-gala.jpg";
import { Reveal } from "./Reveal";

const items = [
  {
    img: science,
    tag: "Exhibition",
    title: "Science & Art Exhibition",
    body: "Students present working models — hydroelectric power stations, satellites, the human body, ecosystems, eclipses and more.",
  },
  {
    img: dance,
    tag: "Performing Arts",
    title: "Dance & Music",
    body: "Yoga, Karate and the performing arts — a rich stage that channels creative expression into confident performers.",
  },
  {
    img: gala,
    tag: "Annual",
    title: "Annual Cultural Gala",
    body: "Our yearly program at Ravindra Natya Graha — Kathak, Garba, singing and acting from young artists in the making.",
  },
];

export function Culture() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-semibold">Life at Brilliant</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight max-w-2xl">
              Beyond the classroom — <em className="text-forest not-italic">a stage for every talent.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="group h-full rounded-3xl overflow-hidden bg-card border border-border transition hover:-translate-y-1.5 hover:shadow-2xl">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={c.img} loading="lazy" width={1024} height={768}
                    alt={c.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-cream/95 backdrop-blur px-3 py-1 text-xs font-semibold text-brick">
                    {c.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold">{c.title}</h3>
                  <p className="mt-3 text-muted-foreground">{c.body}</p>
                  <div className="mt-5 text-sm font-semibold text-brick">Read more →</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
