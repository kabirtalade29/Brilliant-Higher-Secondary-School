import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Reveal } from "./Reveal";

export function VisitUs() {
  return (
    <section id="contact" className="py-24 bg-cream-deep/30">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: Contact Info */}
        <div className="space-y-8">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-forest font-bold">Visit Us</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight text-ink">
              Come, see the school in person.
            </h2>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl">
              We welcome parents at the campus office on all working days. Walk through the classrooms, meet the teachers, and get all your questions answered.
            </p>
          </Reveal>

          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                label: "Address",
                value: "578, Khatiwala Tank, Near Tower Square,\nIndore, Madhya Pradesh 452014",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 731-409-2864",
                href: "tel:+917314092864",
              },
              {
                icon: Mail,
                label: "Email",
                value: "info@brilliantschool.net",
                href: "mailto:info@brilliantschool.net",
              },
              {
                icon: Clock,
                label: "Office Hours",
                value: "Monday to Saturday · 10:30 AM – 5:00 PM",
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <div className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-brick/10 flex items-center justify-center text-brick shrink-0 shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1.5 block text-base font-semibold text-ink hover:text-brick transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="mt-1.5 block text-base font-semibold text-ink whitespace-pre-line leading-relaxed">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: Map Card */}
        <Reveal delay={200} className="w-full flex justify-center">
          <div className="w-full max-w-xl aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-border shadow-xl bg-card">
            <iframe
              title="Brilliant School location map"
              src="https://www.google.com/maps?q=578,+Khatiwala+Tank,+Indore&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.1] contrast-[1.02]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
