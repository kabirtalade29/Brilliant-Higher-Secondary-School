import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 grid sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr] gap-12">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Brilliant Higher Secondary School Logo"
              className="h-11 w-11 object-contain bg-white/10 rounded-xl p-1"
            />
            <div className="leading-none">
              <span className="block font-display text-[22px] font-black text-brick tracking-tight">Brilliant</span>
              <span className="block text-[12px] font-semibold text-cream/65 mt-1">
                Higher Secondary School
              </span>
            </div>
          </div>
          <p className="mt-6 text-sm text-cream/70 leading-relaxed">
            Our goal at Brilliant Higher Secondary School is to provide knowledge and
            guidance, and thereby create an environment that guides students to the
            path of success.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((I, i) => (
              <a key={i} href="#" className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-brick transition">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm uppercase tracking-widest text-cream/50 font-semibold">Quick Links</div>
          <ul className="mt-5 space-y-3 text-sm">
            {["Home", "About Us", "Gallery", "Download Prospectus", "Rules & Regulations", "Facilities", "Contact Us"].map((l) => (
              <li key={l}><a href="#" className="hover:text-cream text-cream/75">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-sm uppercase tracking-widest text-cream/50 font-semibold">Streams</div>
          <ul className="mt-5 space-y-3 text-sm text-cream/75">
            <li>Nursery – Class V</li>
            <li>Class VI – Class X</li>
            <li>Class XI–XII · Science</li>
            <li>Class XI–XII · Commerce</li>
            <li>Class XI–XII · IP</li>
          </ul>
        </div>

        <div>
          <div className="text-sm uppercase tracking-widest text-cream/50 font-semibold">Reach Us</div>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-brick shrink-0" />
              <span>578, Khatiwala Tank<br />Indore, M.P. 452014</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-brick shrink-0" />
              <a href="tel:+919244092864" className="hover:text-cream">+91 92440-92864</a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-brick shrink-0" />
              <a href="mailto:info@brilliantschool.net" className="hover:text-cream">info@brilliantschool.net</a>
            </li>
          </ul>


        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-wrap items-center justify-between gap-2 text-xs text-cream/60">
          <div>© {new Date().getFullYear()} Brilliant Higher Secondary School · All rights reserved.</div>
          <div>Designed with Mahakal Web Technologies</div>
        </div>
      </div>
    </footer>
  );
}
