import { useState } from "react";
import { Reveal } from "./Reveal";
import { Sparkles, BookOpen, Compass, GraduationCap, Trophy, Check, Atom, Landmark, Terminal } from "lucide-react";
import montessoriImg from "@/assets/montessori.jpg";
import heroImg from "@/assets/hero-students.jpg";
import scienceImg from "@/assets/science-exhibition.jpg";
import danceImg from "@/assets/dance-music.jpg";
import galaImg from "@/assets/annual-gala.jpg";

export function Academics() {
  const [activeTab, setActiveTab] = useState(0);

  const stages = [
    {
      label: "Nursery",
      icon: Sparkles,
      title: "Nursery & Pre-Primary",
      desc: "Play-based learning that sparks curiosity, motor skills and confidence in our youngest learners.",
      points: ["Play-way method", "Storytelling & rhymes", "Safe, colourful spaces"],
      img: montessoriImg,
    },
    {
      label: "Primary",
      icon: BookOpen,
      title: "Primary School",
      desc: "Building strong foundations in literacy, numeracy and sciences through engaging, activity-based lessons.",
      points: ["Smart classrooms", "Foundational literacy & math", "Creative arts & outdoor play"],
      img: heroImg,
    },
    {
      label: "Middle",
      icon: Compass,
      title: "Middle School",
      desc: "Expanding academic horizons and promoting critical thinking, collaboration and scientific temperament.",
      points: ["Science & Math focus", "Introduction to coding", "Martial Arts & physical training"],
      img: scienceImg,
    },
    {
      label: "Secondary",
      icon: GraduationCap,
      title: "Secondary School",
      desc: "Focused preparation for MP Board examinations with emphasis on core concept clarity and analytical thinking.",
      points: ["Structured Board preparation", "Continuous academic mentoring", "Career counseling support"],
      img: danceImg,
    },
    {
      label: "Higher Secondary",
      icon: Trophy,
      title: "Higher Secondary School",
      desc: "Rigorous academic pathways across Science, Commerce and IP streams, prepping learners for board exams and college ahead.",
      points: ["PCM/PCB, Commerce & IP paths", "Working biology lab experiments", "Decades of experienced guidance"],
      img: galaImg,
    },
  ];

  const activeStage = stages[activeTab];

  return (
    <section id="academics" className="py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4">
        {/* Main Header */}
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-brick font-bold">Academics</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              A journey from <span className="text-brick italic">Nursery to XII</span>, designed with care.
            </h2>
          </Reveal>
        </div>

        {/* Tabbed Interactive Section */}
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 items-start pb-20 border-b border-border/60">
          {/* Tabs Container */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-4 md:pb-0 scrollbar-none snap-x">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={stage.label}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-full md:rounded-2xl font-semibold text-sm transition shrink-0 md:w-full text-left snap-center ${
                    isActive
                      ? "bg-brick text-primary-foreground shadow-md shadow-brick/20"
                      : "bg-white border border-border text-muted-foreground hover:bg-cream-deep hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {stage.label}
                </button>
              );
            })}
          </div>

          {/* Details Content Card */}
          <Reveal key={activeTab}>
            <div className="rounded-[2.5rem] bg-cream-deep/20 border border-border p-6 sm:p-10 shadow-xl grid lg:grid-cols-[1.1fr_1fr] gap-8 items-center min-h-[380px]">
              {/* Card Left Details */}
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-brick text-primary-foreground flex items-center justify-center shadow-sm shadow-brick/20">
                  <activeStage.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-ink leading-tight">
                    {activeStage.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                    {activeStage.desc}
                  </p>
                </div>

                <ul className="space-y-3">
                  {activeStage.points.map((pt) => (
                    <li key={pt} className="flex gap-3 items-center text-sm font-semibold text-ink">
                      <span className="h-5 w-5 rounded-full bg-brick/10 flex items-center justify-center text-brick shrink-0">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Right Image */}
              <div className="w-full flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-border">
                  <img
                    src={activeStage.img}
                    alt={activeStage.title}
                    className="w-full h-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Senior Secondary Streams (XI-XII) */}
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-ink mb-1">
              Senior Secondary Streams (XI–XII)
            </h3>
            <p className="text-muted-foreground text-sm max-w-2xl mb-10">
              Affiliated to the MP Board, offering rigorous specialized tracks with practical instruction.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Atom,
                title: "Science",
                grades: "XI–XII",
                desc: "PCM / PCB pathways for engineering, medical and pure-science aspirants, backed by a working biology lab and practical-first teaching.",
                tags: ["Physics", "Chemistry", "Maths / Biology"],
                tone: "bg-brick text-primary-foreground",
              },
              {
                icon: Landmark,
                title: "Commerce",
                grades: "XI–XII",
                desc: "Accountancy, Business Studies and Economics with real-world case work — a strong runway into CA, CS, BBA and BCom.",
                tags: ["Accountancy", "Economics", "Business Studies"],
                tone: "bg-cream border border-border text-ink",
              },
              {
                icon: Terminal,
                title: "Informatics Practices (IP)",
                grades: "XI–XII",
                desc: "A modern computing stream introducing programming, databases and applied IT — for the students building tomorrow.",
                tags: ["Python", "SQL Databases", "Applied IT"],
                tone: "bg-forest text-secondary-foreground",
              },
            ].map((stream, i) => (
              <Reveal key={stream.title} delay={i * 100}>
                <div className={`rounded-3xl p-8 h-full transition hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between ${stream.tone}`}>
                  <div>
                    <stream.icon className="h-7 w-7 mb-6 text-current opacity-90" />
                    <div className="font-display font-black text-2xl leading-none">{stream.title}</div>
                    <div className={`text-xs font-bold uppercase tracking-widest mt-2 ${stream.tone.includes("bg-cream") ? "text-brick" : "opacity-80"}`}>
                      {stream.grades}
                    </div>
                    <p className={`mt-4 text-sm leading-relaxed ${stream.tone.includes("bg-cream") ? "text-muted-foreground" : "opacity-90"}`}>
                      {stream.desc}
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-current/10">
                    {stream.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          stream.tone.includes("bg-cream")
                            ? "bg-cream-deep text-ink/80"
                            : "bg-white/15 text-current"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
