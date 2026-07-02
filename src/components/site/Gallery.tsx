import { useState } from "react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { X } from "lucide-react";
import { Reveal } from "./Reveal";

const imgs = [
  { src: g1, alt: "Campus building", span: "md:col-span-2 md:row-span-2" },
  { src: g2, alt: "Computer lab", span: "" },
  { src: g3, alt: "Science lab" , span: "" },
  { src: g4, alt: "Library", span: "md:col-span-2" },
  { src: g5, alt: "Sports ground", span: "" },
  { src: g6, alt: "Preschool classroom", span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="gallery" className="py-24 bg-cream-deep/50">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-forest font-semibold">Gallery</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">See and feel it.</h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              A glimpse into everyday life at Brilliant — labs, classrooms, playgrounds and moments in between.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {imgs.map((im, i) => (
            <Reveal key={i} delay={i * 60} className={im.span}>
              <button
                onClick={() => setOpen(im.src)}
                className="group relative h-full w-full overflow-hidden rounded-2xl bg-cream shadow-md hover:shadow-2xl transition"
              >
                <img
                  src={im.src} alt={im.alt} loading="lazy" width={800} height={600}
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                <span className="absolute bottom-3 left-3 text-cream text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                  {im.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[80] bg-ink/85 backdrop-blur grid place-items-center p-4 animate-in fade-in"
        >
          <button className="absolute top-6 right-6 h-11 w-11 grid place-items-center rounded-full bg-cream text-ink">
            <X />
          </button>
          <img src={open} alt="" className="max-h-[86vh] max-w-[92vw] rounded-2xl shadow-2xl" />
        </div>
      )}
    </section>
  );
}
