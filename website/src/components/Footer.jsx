import { Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'AE Services', href: '#service-ae' },
  { label: 'SDR Services', href: '#service-sdr' },
  { label: 'GTM', href: '#service-gtm' },
  { label: 'Our Approach', href: '#conversational-selling' },
  { label: 'Who We Serve', href: '#icp' },
  { label: 'Cost Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#0B0F1A] text-white border-t border-[#1B2236]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        {/* Top Three-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1B2236]">
          {/* Brand & Summary Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="inline-block bg-white rounded-lg px-3 py-1.5" aria-label="Remedi-X Solutions Home">
              <img src="/remedix-logo.svg" alt="Remedi-X Solutions" className="h-7" />
            </a>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              Founder-led fractional and contract AE, SDR and GTM services for startups and established B2B technology companies.
            </p>
          </div>

          {/* Navigation Column (4 cols) */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#94A3B8]">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#CBD5E1]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch Column (3 cols) */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#94A3B8]">
              Get in Touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href="mailto:Mamoon@remedixsolutions.com"
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <Mail size={16} className="text-[#A855F7] shrink-0" />
                  <span>Mamoon@remedixsolutions.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+18455227481"
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <Phone size={16} className="text-[#A855F7] shrink-0" />
                  <span>+1 (845) 522-7481</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#94A3B8]">
                <MapPin size={16} className="text-[#A855F7] shrink-0" />
                <span>Remote | Serving B2B Companies</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Tagline Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>&copy; {currentYear} Remedi-X Solutions. All rights reserved.</p>
          <p className="text-[#94A3B8]">Conversational Selling • Full-Cycle Sales Execution</p>
        </div>
      </div>
    </footer>
  );
}
