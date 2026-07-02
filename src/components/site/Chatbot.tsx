import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type Msg = { role: "bot" | "user"; text: string };

const faqs: { q: string[]; a: string }[] = [
  { q: ["hi", "hello", "hey"], a: "Hello! 👋 I'm Brilly, the school assistant. Ask me about admissions, timings, streams or contact." },
  { q: ["timing", "hour", "open", "close"], a: "Office hours: Monday to Saturday · 9:30 AM – 5:30 PM." },
  { q: ["phone", "call", "contact", "number"], a: "You can call us at +91-92440-92864 or email info@brilliantschool.net." },
  { q: ["address", "location", "where"], a: "We're located at 578, Khatiwala Tank, Near Tower Square, Indore, Madhya Pradesh 452014." },
  { q: ["admission", "apply", "enroll", "join"], a: "Admissions for 2026–27 are open with limited seats. Click 'Enquire about admission' or say 'apply' — our team will get back to you within 24 hours." },
  { q: ["class", "grade", "range", "nursery"], a: "We teach from Nursery to Class XII, with Science, Commerce and IP streams at senior secondary level." },
  { q: ["stream", "science", "commerce", "ip"], a: "At the +2 level (Class XI–XII) we offer Science, Commerce and IP (Informatics Practices) streams under the MP Board." },
  { q: ["fee", "fees"], a: "Fees vary by class. Please call +91-92440-92864 or submit an enquiry — our admissions team will share the fee structure." },
  { q: ["transport", "bus"], a: "We run a safe school bus fleet across Indore with trained staff." },
  { q: ["principal", "founder"], a: "Our leadership team would love to meet you — please book a campus visit via the Enquiry form." },
];

function reply(text: string): string {
  const t = text.toLowerCase();
  for (const f of faqs) if (f.q.some((k) => t.includes(k))) return f.a;
  return "I can help with admissions, timings, streams, transport or contact info. Try asking 'How do I apply?' or 'What are your timings?'";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm Brilly 👋 Ask me anything about Brilliant Higher Secondary School." },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: reply(t) }]), 400);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-24 z-[70] h-14 w-14 grid place-items-center rounded-full bg-brick text-primary-foreground shadow-2xl hover:-translate-y-1 transition"
        aria-label="Open chat"
      >
        {open ? <X /> : <MessageCircle />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 md:right-24 z-[70] w-[min(92vw,380px)] rounded-3xl bg-cream border border-border shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 fade-in">
          <div className="bg-brick text-primary-foreground p-4 flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Brilly Logo"
              className="h-10 w-10 rounded-full object-contain bg-white/15 p-1"
            />
            <div>
              <div className="font-semibold">Brilly · Admissions Assistant</div>
              <div className="text-xs opacity-80">Usually replies instantly</div>
            </div>
          </div>
          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-cream-deep/40">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-brick text-primary-foreground rounded-br-sm" : "bg-cream border border-border rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="p-3 border-t border-border bg-cream flex flex-wrap gap-1.5">
            {["Timings", "How to apply?", "Fees", "Streams"].map((s) => (
              <button key={s} onClick={() => send(s)} className="text-xs rounded-full bg-cream-deep px-3 py-1.5 hover:bg-brick hover:text-primary-foreground transition">
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-3 border-t border-border flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about admissions…"
              className="flex-1 rounded-full bg-cream-deep px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brick/30"
            />
            <button className="h-10 w-10 grid place-items-center rounded-full bg-brick text-primary-foreground">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/919244092864"
        target="_blank" rel="noreferrer"
        aria-label="WhatsApp us"
        className="fixed bottom-5 right-5 z-[70] h-14 w-14 grid place-items-center rounded-full bg-forest text-secondary-foreground shadow-2xl hover:-translate-y-1 transition"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.7 6L0 24l6.2-1.6A11.9 11.9 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5ZM12 22c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 0 1 2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10Zm5.5-7.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.9-1.7-2.2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1 2.9 1.2 3.1c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.7.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4Z" />
        </svg>
      </a>
    </>
  );
}
