import { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Loader2, AlertCircle, X, Calendar, Clock } from 'lucide-react';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzcLnb5YwPrbJcNKcFQg3pVuhJdKnkyf828yBQkFsUSXzfbi4I2uip0Twitu5My1_04/exec';

const CALENDLY_BASE_URL = 'https://calendly.com/mamoon-remedixsolutions/30min';
const CALENDLY_EMBED_URL =
  'https://calendly.com/mamoon-remedixsolutions/30min?hide_gdpr_banner=1&primary_color=7c3aed&text_color=0f172a&background_color=ffffff';

const DISCUSSION_TOPICS = [
  'Your product and the problems it solves',
  'Target customers and market opportunities',
  'Previous and current sales efforts',
  'Sales goals and existing challenges',
  'The scope of a potential engagement',
];

const INITIAL_FORM = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  companyWebsite: '',
  interestedIn: '',
  aboutBusiness: '',
};

export default function CTA() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const calendlyContainerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.Calendly) return;
    const existingScript = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!isCalendlyOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCalendlyOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const container = calendlyContainerRef.current;
    if (container && window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
      container.innerHTML = '';
      window.Calendly.initInlineWidget({
        url: CALENDLY_EMBED_URL,
        parentElement: container,
      });
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCalendlyOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleOpenCalendly = (e) => {
    if (window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
      e.preventDefault();
      setIsCalendlyOpen(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');

    const rawWebsite = formData.companyWebsite.trim();
    const normalizedWebsite =
      rawWebsite && !/^https?:\/\//i.test(rawWebsite) ? `https://${rawWebsite}` : rawWebsite;

    const fullName = formData.fullName.trim();
    const businessEmail = formData.businessEmail.trim();
    const companyName = formData.companyName.trim();
    const interestedIn = formData.interestedIn;
    const aboutBusiness = formData.aboutBusiness.trim();

    try {
      const formBody = new FormData();
      formBody.append('fullName', fullName);
      formBody.append('businessEmail', businessEmail);
      formBody.append('companyName', companyName);
      formBody.append('companyWebsite', normalizedWebsite || 'Not provided');
      formBody.append('interestedIn', interestedIn);
      formBody.append('aboutBusiness', aboutBusiness);
      formBody.append('serviceInterest', interestedIn);
      formBody.append('opportunityDescription', aboutBusiness);
      formBody.append('name', fullName);
      formBody.append('email', businessEmail);
      formBody.append(
        'phone',
        normalizedWebsite ? `${companyName} (${normalizedWebsite})` : companyName
      );
      formBody.append(
        'message',
        [
          `Company: ${companyName}`,
          `Website: ${normalizedWebsite || 'Not provided'}`,
          `Interested In: ${interestedIn}`,
          `About Business: ${aboutBusiness}`,
        ].join('\n')
      );

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formBody,
        mode: 'no-cors',
      });

      setStatus('success');
      setFormData(INITIAL_FORM);
      setTimeout(() => setStatus('idle'), 6000);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Discovery Context, What We'll Discuss & Schedule a Meeting (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
                Let&apos;s Discuss Your Sales Goals.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                Looking to bring a product to market, build pipeline or close more deals? Let&apos;s discuss your business, what you&apos;re looking to accomplish and how Remedi-X can help.
              </p>
            </div>

            {/* What We'll Discuss Card */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                What We&apos;ll Discuss
              </h3>
              <ul className="mt-4 space-y-3">
                {DISCUSSION_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="text-[#8B3DFF] shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#334155] leading-snug">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schedule a Meeting Card */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Schedule a Meeting
              </h3>
              <p className="mt-1.5 text-[14px] text-[#475569] leading-relaxed">
                Book a 30-minute conversation directly with the founder.
              </p>
              <div className="mt-4">
                <a
                  href={CALENDLY_BASE_URL}
                  id="calendly-schedule-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenCalendly}
                  className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
                >
                  Schedule a Meeting
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Send an Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 lg:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <h3 className="font-heading text-xl font-bold text-[#0F172A]">
              Send an Inquiry
            </h3>
            <p className="mt-1 text-sm text-[#64748B]">
              All inquiries go directly to Mamoon Mahdi, founder of Remedi-X Solutions.
            </p>

            <form id="discovery-inquiry-form" onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="full-name" className="block text-xs font-semibold text-[#334155] mb-1.5">
                    Full Name<span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange('fullName')}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                  />
                </div>

                <div>
                  <label htmlFor="business-email" className="block text-xs font-semibold text-[#334155] mb-1.5">
                    Business Email<span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="business-email"
                    name="businessEmail"
                    type="email"
                    required
                    value={formData.businessEmail}
                    onChange={handleChange('businessEmail')}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="company-name" className="block text-xs font-semibold text-[#334155] mb-1.5">
                    Company Name<span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="company-name"
                    name="companyName"
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={handleChange('companyName')}
                    placeholder="Company name"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                  />
                </div>

                <div>
                  <label htmlFor="company-website" className="block text-xs font-semibold text-[#334155] mb-1.5">
                    Company Website (Optional)
                  </label>
                  <input
                    id="company-website"
                    name="companyWebsite"
                    type="text"
                    inputMode="url"
                    value={formData.companyWebsite}
                    onChange={handleChange('companyWebsite')}
                    placeholder="https://company.com"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="interested-in" className="block text-xs font-semibold text-[#334155] mb-1.5">
                  Interested In<span className="text-[#7C3AED]">*</span>
                </label>
                <select
                  id="interested-in"
                  name="interestedIn"
                  required
                  value={formData.interestedIn}
                  onChange={handleChange('interestedIn')}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="Fractional / Contract AE">Fractional / Contract AE</option>
                  <option value="Fractional / Contract SDR">Fractional / Contract SDR</option>
                  <option value="GTM Execution & Market Expansion">
                    GTM Execution &amp; Market Expansion
                  </option>
                  <option value="Multiple Services">Multiple Services</option>
                  <option value="Not Sure Yet">Not Sure Yet</option>
                </select>
              </div>

              <div>
                <label htmlFor="about-business" className="block text-xs font-semibold text-[#334155] mb-1.5">
                  Tell Us About Your Business<span className="text-[#7C3AED]">*</span>
                </label>
                <textarea
                  id="about-business"
                  name="aboutBusiness"
                  rows={4}
                  required
                  value={formData.aboutBusiness}
                  onChange={handleChange('aboutBusiness')}
                  placeholder="Briefly describe your product or service and what you're looking to accomplish."
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                />
              </div>

              {status === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2.5 text-emerald-700 text-sm font-medium">
                  <CheckCircle2 size={18} className="shrink-0" />
                  Inquiry received. Thank you—Mamoon will follow up shortly.
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2.5 text-red-700 text-sm font-medium">
                  <AlertCircle size={18} className="shrink-0" />
                  Submission failed. Please email{' '}
                  <a href="mailto:Mamoon@remedixsolutions.com" className="underline">
                    Mamoon@remedixsolutions.com
                  </a>{' '}
                  directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition cursor-pointer disabled:opacity-70"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  'Send Inquiry'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Custom Branded Calendly Modal */}
      {isCalendlyOpen && (
        <div
          id="calendly-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendly-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCalendlyOpen(false);
          }}
          className="fixed inset-0 z-[100] bg-[#0B0F1A]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="relative w-full max-w-[960px] rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_25px_70px_-15px_rgba(15,23,42,0.45)] overflow-hidden my-auto">
            {/* Dark Navy Branded Modal Header */}
            <div className="bg-[#0F1322] text-white px-5 sm:px-7 py-4 flex items-center justify-between gap-4 border-b border-[#1E263B]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#23193B] border border-[#3B2667] text-[#A855F7] flex items-center justify-center shrink-0">
                  <Calendar size={17} />
                </div>
                <div className="min-w-0">
                  <h4 id="calendly-modal-title" className="text-sm sm:text-base font-bold text-white truncate">
                    Schedule an Introductory Meeting
                  </h4>
                  <p className="text-xs text-[#94A3B8] flex items-center gap-1.5 mt-0.5">
                    <Clock size={12} className="text-[#A855F7] shrink-0" />
                    <span>30 min • Mamoon Mahdi, Founder at Remedi-X Solutions</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                id="calendly-modal-close"
                onClick={() => setIsCalendlyOpen(false)}
                aria-label="Close scheduling modal"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Wide Calendly Inline Embed Container */}
            <div className="bg-white">
              <div
                ref={calendlyContainerRef}
                className="w-full min-w-[300px] h-[620px] sm:h-[660px]"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
