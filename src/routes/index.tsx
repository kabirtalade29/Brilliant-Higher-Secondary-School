import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Stats } from "@/components/site/Stats";
import { Academics } from "@/components/site/Academics";
import { Montessori } from "@/components/site/Montessori";
import { Culture } from "@/components/site/Culture";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Blog } from "@/components/site/Blog";
import { AdmissionsCTA } from "@/components/site/AdmissionsCTA";
import { VisitUs } from "@/components/site/VisitUs";
import { Footer } from "@/components/site/Footer";
import { ApplyDialog } from "@/components/site/ApplyDialog";
import { Chatbot } from "@/components/site/Chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brilliant Higher Secondary School · Indore | Admissions 2026–27" },
      { name: "description", content: "Co-educational English-medium MP Board school in Indore. Nursery to Class XII with Science, Commerce and IR streams. Admissions 2026–27 open." },
      { property: "og:title", content: "Brilliant Higher Secondary School · Indore" },
      { property: "og:description", content: "Where every child is known, nurtured and brilliant. Admissions 2026–27 open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [apply, setApply] = useState(false);
  const open = () => setApply(true);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onApply={open} />
      <main>
        <Hero onApply={open} />
        <About />
        <Stats />
        <Academics />
        <Montessori />
        <Culture />
        <Gallery />
        <Testimonials />
        <Blog />
        <AdmissionsCTA onApply={open} />
        <VisitUs />
      </main>
      <Footer />
      <Chatbot />
      <ApplyDialog open={apply} onClose={() => setApply(false)} />
    </div>
  );
}
