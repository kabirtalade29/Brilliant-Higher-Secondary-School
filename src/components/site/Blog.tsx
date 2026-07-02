import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import { Reveal } from "./Reveal";

const posts = [
  { img: b1, tag: "Learning", title: "Early Childhood Education", excerpt: "Why the first six years shape everything that follows — a note for parents." },
  { img: b2, tag: "Reflection", title: "A Child Without Education Is Like a Bird Without Wings", excerpt: "On the quiet, cumulative gift of consistent schooling." },
  { img: b3, tag: "Guide", title: "What Is Early Childhood Education?", excerpt: "A gentle, practical guide to Montessori and play-based learning." },
];

export function Blog() {
  return (
    <section className="py-24 bg-cream-deep/50">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-brick font-semibold">Our Blog</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Follow our latest notes.</h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group h-full rounded-3xl bg-card border border-border overflow-hidden transition hover:-translate-y-1.5 hover:shadow-2xl">
                <div className="overflow-hidden aspect-[16/10]">
                  <img src={p.img} alt={p.title} loading="lazy" width={800} height={500} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-forest uppercase tracking-widest">{p.tag}</span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-4 text-sm font-semibold text-brick">Read article →</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
