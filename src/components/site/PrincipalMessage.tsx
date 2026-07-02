import { Reveal } from "./Reveal";

export function PrincipalMessage() {
  return (
    <section className="py-24 bg-white border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-[1fr_1.5fr] gap-12 items-center">
        {/* Left: Portrait */}
        <Reveal>
          <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border border-border shadow-2xl">
            <img
              src="/images/image.png"
              alt="Mr. Ishit Malvi, Principal"
              className="w-full h-full object-cover grayscale-[0.05] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream">
              <div className="font-display font-black text-xl leading-none">Mr. Ishit Malvi</div>
              <div className="text-xs opacity-90 mt-1">Principal · Brilliant HSS, Indore</div>
            </div>
          </div>
        </Reveal>

        {/* Right: Message */}
        <div className="space-y-6">
          <Reveal delay={100}>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">Principal's Message</span>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-ink">
              Welcoming you to Brilliant.
            </h2>
          </Reveal>

          <Reveal delay={200} className="relative">
            <span className="absolute -top-10 -left-6 text-brick/10 font-display text-9xl leading-none select-none font-black">“</span>
            <p className="font-display text-xl sm:text-2xl font-semibold italic text-ink/90 leading-relaxed relative z-10">
              Every child who walks through our gates carries a spark. Our privilege — and our promise — is to help that spark become a lifelong flame of curiosity, character and confidence.
            </p>
          </Reveal>

          <Reveal delay={300} className="space-y-4 pt-4 border-t border-border/60 text-muted-foreground text-sm sm:text-base leading-relaxed">
            <p>
              At Brilliant Higher Secondary School, we believe that education is more than preparing children for exams. It is about nurturing their natural curiosity, building sound moral character, and equipping them with the resilience needed to face a changing world.
            </p>
            <p>
              Our dedicated educators work closely with each student to understand their unique potential. By blending traditional values of discipline and respect with modern digital smart classrooms and active, hands-on learning, we guide each young mind toward lifelong achievement.
            </p>
            <div className="pt-2">
              <div className="font-display font-black text-ink">— Mr. Ishit Malvi</div>
              <div className="text-xs text-muted-foreground mt-0.5">Principal, Brilliant Higher Secondary School</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
