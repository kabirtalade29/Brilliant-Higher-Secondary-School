import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { Reveal } from "./Reveal";

export function VisitUs() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-cream-deep/30">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-start">
        {/* Left: Contact Info & Map */}
        <div className="space-y-10">
          <div className="space-y-6">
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
                  value: "+91 92440-92864",
                  href: "tel:+919244092864",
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
                  value: "Monday to Saturday · 9:30 AM – 5:30 PM",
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

          {/* Embedded Google Map */}
          <Reveal delay={150} className="w-full">
            <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden border border-border shadow-md bg-card">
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

        {/* Right: Interactive Enquiry Form */}
        <Reveal delay={200} className="w-full lg:sticky lg:top-28">
          <div className="w-full rounded-[2.5rem] border border-border bg-white p-8 sm:p-10 shadow-xl">
            <div>
              <h3 className="font-display text-3xl font-black text-ink">Send us an enquiry</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We usually reply within one working day.
              </p>
            </div>

            {submitted ? (
              <div className="mt-8 py-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95">
                <CheckCircle className="h-16 w-16 text-forest animate-bounce" />
                <h4 className="mt-4 font-display font-bold text-2xl text-ink">Enquiry Submitted!</h4>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  Thank you for reaching out. Our admissions counselor will contact you shortly on the details provided.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-2xl bg-cream/40 border border-border px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-brick/30 focus:border-brick/30 transition text-ink font-semibold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl bg-cream/40 border border-border px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-brick/30 focus:border-brick/30 transition text-ink font-semibold"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 92440-92864"
                      className="w-full rounded-2xl bg-cream/40 border border-border px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-brick/30 focus:border-brick/30 transition text-ink font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full rounded-2xl bg-cream/40 border border-border px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-brick/30 focus:border-brick/30 transition text-ink font-semibold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brick text-primary-foreground py-4 font-bold text-base shadow-lg hover:bg-brick-deep hover:-translate-y-0.5 transition"
                >
                  Send Enquiry <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
