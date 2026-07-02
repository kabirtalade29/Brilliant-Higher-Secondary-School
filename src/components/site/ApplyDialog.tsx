import { useEffect, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

export function ApplyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", cls: "", phone: "", email: "", message: "" });

  useEffect(() => {
    if (!open) {
      setDone(false);
      setForm({ name: "", cls: "", phone: "", email: "", message: "" });
    }
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto grid place-items-center p-4 bg-ink/70 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg rounded-3xl bg-cream border border-border shadow-2xl p-6 sm:p-8 my-8 animate-in zoom-in-95">
        <button onClick={onClose} className="absolute top-4 right-4 h-9 w-9 grid place-items-center rounded-full hover:bg-cream-deep">
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-full bg-forest text-secondary-foreground grid place-items-center animate-in zoom-in duration-500">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-6 font-display text-3xl font-bold">Thank you!</h3>
            <p className="mt-2 text-muted-foreground">
              Your admission enquiry has been received. Our team will call you within 24 hours.
            </p>
            <button onClick={onClose} className="mt-6 rounded-full bg-brick text-primary-foreground px-6 py-3 font-semibold">
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="text-xs uppercase tracking-widest text-brick font-semibold">Admissions 2026–27</div>
            <h3 className="mt-2 font-display text-3xl font-bold">Enquiry Form</h3>
            <p className="text-sm text-muted-foreground mt-1">We'll get back within 24 hours.</p>

            <form
              onSubmit={(e) => { e.preventDefault(); setDone(true); }}
              className="mt-6 space-y-4"
            >
              <Field label="Parent / Student name">
                <input required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
              </Field>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Class applying for">
                  <select required value={form.cls} onChange={(e) => setForm({ ...form, cls: e.target.value })} className="input">
                    <option value="">Select…</option>
                    <option>Nursery</option><option>LKG / UKG</option>
                    <option>Class I–V</option><option>Class VI–X</option>
                    <option>XI · Science</option><option>XI · Commerce</option><option>XI · IR</option>
                  </select>
                </Field>
                <Field label="Phone">
                  <input required pattern="[0-9+\-\s]{7,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" />
                </Field>
              </div>
              <Field label="Email">
                <input required type="email" maxLength={120} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
              </Field>
              <Field label="Message (optional)">
                <textarea rows={3} maxLength={500} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" />
              </Field>
              <button className="w-full rounded-full bg-brick text-primary-foreground py-3.5 font-semibold hover:-translate-y-0.5 transition shadow-lg">
                Submit Enquiry
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        .input { width:100%; padding: 0.75rem 1rem; border-radius: 0.85rem; background: var(--cream-deep); border: 1px solid var(--border); outline: none; font: inherit; }
        .input:focus { border-color: var(--brick); box-shadow: 0 0 0 3px oklch(0.55 0.18 27 / 0.15); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
