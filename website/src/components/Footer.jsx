import { Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Contract AE', href: '#service-ae' },
  { label: 'Contract SDR', href: '#service-sdr' },
  { label: 'GTM Development', href: '#service-gtm' },
  { label: 'Conversational Selling', href: '#conversational-selling' },
  { label: 'Who We Serve', href: '#icp' },
  { label: 'Cost Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="inline-block mb-5 bg-white rounded-xl px-3 py-2">
              <img src="/remedix-logo.svg" alt="Remedi-X Solutions" className="h-8" />
            </a>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
              Founder-led Contract AE, Contract SDR, and GTM execution for established AI, SaaS, and cybersecurity companies targeting SMB and mid-market accounts.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-xs font-bold text-purple-light uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xs font-bold text-purple-light uppercase tracking-widest mb-5">
              Get In Touch
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-purple-light shrink-0" />
                <a
                  href="mailto:Mamoon@remedixsolutions.com"
                  className="text-sm text-slate-300 hover:text-white transition-colors"
                >
                  Mamoon@remedixsolutions.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-purple-light shrink-0" />
                <a
                  href="tel:+18455227481"
                  className="text-sm text-slate-300 hover:text-white transition-colors"
                >
                  +1 (845) 522-7481
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-purple-light shrink-0" />
                <span className="text-sm text-slate-300">
                  Remote — Serving B2B Tech Companies
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} Remedi-X Solutions. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Conversational Selling • Full-Cycle Sales Execution
          </p>
        </div>
      </div>
    </footer>
  );
}
