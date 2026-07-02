import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About" },
  { href: "#academics", label: "Academics" },
  { href: "#campus", label: "Campus" },
  { href: "#admissions", label: "Admissions" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onApply }: { onApply: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility marquee bar */}
      <div className="bg-brick text-primary-foreground text-xs sm:text-sm py-2 overflow-hidden whitespace-nowrap relative select-none w-full border-b border-white/10">
        <div className="flex w-max animate-marquee">
          <div className="flex gap-8 whitespace-nowrap px-4">
            <span>● Admissions Open 2026–2027</span>
            <span>/</span>
            <span>Nursery — Class XII</span>
            <span>/</span>
            <span>Science · Commerce · IP Streams for XI–XII</span>
            <span>/</span>
            <span>Limited Seats Available</span>
            <span>/</span>
            <span>Call +91 92440-92864</span>
          </div>
          {/* Duplicate for seamless loop */}
          <div className="flex gap-8 whitespace-nowrap px-4">
            <span>● Admissions Open 2026–2027</span>
            <span>/</span>
            <span>Nursery — Class XII</span>
            <span>/</span>
            <span>Science · Commerce · IP Streams for XI–XII</span>
            <span>/</span>
            <span>Limited Seats Available</span>
            <span>/</span>
            <span>Call +91 92440-92864</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={cn(
          "transition-all duration-300 border-b border-transparent",
          scrolled
            ? "bg-cream/85 backdrop-blur-md shadow-[0_4px_24px_-16px_rgba(0,0,0,0.2)] border-border"
            : "bg-cream/0"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between py-4">
          <a href="#top" className="flex items-center gap-3 group">
            <img
              src="/images/logo.png"
              alt="Brilliant Higher Secondary School Logo"
              className="h-11 w-11 object-contain group-hover:scale-105 transition"
            />
            <span className="leading-none">
              <span className="block font-display text-[22px] font-black text-brick tracking-tight">Brilliant</span>
              <span className="block text-[12px] font-semibold text-muted-foreground mt-1">
                Higher Secondary School
              </span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-brick hover:bg-cream-deep transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onApply}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest text-secondary-foreground px-5 py-2.5 text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
            >
              Apply Now
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 rounded-full bg-cream-deep"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-cream animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-border/60 font-medium"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  onApply();
                }}
                className="mt-3 rounded-full bg-forest text-secondary-foreground py-3 font-semibold"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
