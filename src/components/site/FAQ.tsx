import { useState } from "react";
import { Reveal } from "./Reveal";
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Which board is the school affiliated with?",
      a: "Brilliant Higher Secondary School is fully recognized and affiliated with the Madhya Pradesh Board of Secondary Education (MP Board), offering instruction in English medium.",
    },
    {
      q: "What classes do you offer?",
      a: "We offer comprehensive education from Nursery and Pre-Primary through Class XII. For senior secondary grades (XI–XII), we offer dedicated Science (PCM/PCB), Commerce, and Informatics Practices (IP) streams.",
    },
    {
      q: "When do admissions for 2026–2027 begin?",
      a: "Admissions for the academic session 2026–2027 are officially open. We recommend applying early as seats are strictly limited to maintain a 1:1 focus in each grade.",
    },
    {
      q: "What are the school office timings?",
      a: "Our school office hours are Monday through Saturday, from 9:30 AM to 5:30 PM. Parents are welcome to visit during these hours to query details or tour the campus.",
    },
    {
      q: "Do you provide transport?",
      a: "Yes, we run a secure and managed bus transport fleet across major residential routes in Indore. Please contact our office at +91 92440-92864 to check the current route availability from your neighborhood.",
    },
  ];

  return (
    <section className="py-24 bg-white border-b border-border/60">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">FAQs</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              Questions, answered.
            </h2>
          </Reveal>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <Reveal key={faq.q} delay={idx * 50}>
                <div className="border border-border rounded-3xl bg-cream/20 overflow-hidden transition hover:border-brick/30">
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-bold text-lg sm:text-xl text-ink gap-4"
                  >
                    <span>{faq.q}</span>
                    <span className="h-8 w-8 rounded-full bg-cream-deep/30 flex items-center justify-center text-ink/80 shrink-0">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[200px] border-t border-border" : "max-h-0"
                    }`}
                  >
                    <div className="px-6 py-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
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
