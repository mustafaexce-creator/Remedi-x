import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Contract AE', href: '#service-ae' },
  { label: 'Contract SDR', href: '#service-sdr' },
  { label: 'GTM', href: '#service-gtm' },
  { label: 'Approach', href: '#conversational-selling' },
  { label: 'Who We Serve', href: '#icp' },
  { label: 'Cost Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg border-purple/15 shadow-sm py-3'
          : 'bg-white/80 backdrop-blur-md border-transparent py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group shrink-0" aria-label="Remedi-X Solutions Home">
          <img
            src="/remedix-logo.svg"
            alt="Remedi-X Solutions"
            className="h-9 sm:h-10 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-purple transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-purple after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-purple text-white hover:bg-purple-dark transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-purple/25 whitespace-nowrap"
          >
            Explore a Sales Partnership
            <ArrowRight size={15} />
          </a>
        </div>

        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-navy-deep p-2 hover:text-purple transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="bg-white border-t border-purple/10 shadow-xl mx-4 mt-2 rounded-2xl p-5 flex flex-col gap-1.5">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-text-secondary hover:text-purple hover:bg-purple/5 rounded-lg px-3 py-2.5 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-purple text-white hover:bg-purple-dark transition-colors"
            >
              Explore a Sales Partnership
              <ArrowRight size={15} />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
