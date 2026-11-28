import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle, CalendarCheck2 } from 'lucide-react';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzcLnb5YwPrbJcNKcFQg3pVuhJdKnkyf828yBQkFsUSXzfbi4I2uip0Twitu5My1_04/exec';

const DISCOVERY_TOPICS = [
  'Previous sales efforts—what worked and what failed',
  'Existing customer profiles and use cases',
  'Sales-cycle length and average contract value',
  'Commercial model and deal economics',
  'Implementation and technical demo requirements',
  'Internal sales support and onboarding capacity',
  'Sales tools and CRM access',
];

const INITIAL_FORM = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  companyWebsite: '',
  industry: 'B2B SaaS',
  serviceInterest: 'Contract AE & Full-Cycle Sales',
  hasPayingCustomers: 'Yes',
  opportunityDescription: '',
};

export default function CTA() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');

    const rawWebsite = formData.companyWebsite.trim();
    const normalizedWebsite =
      rawWebsite && !/^https?:\/\//i.test(rawWebsite) ? `https://${rawWebsite}` : rawWebsite;

    try {
      const formBody = new FormData();
      formBody.append('fullName', formData.fullName.trim());
      formBody.append('businessEmail', formData.businessEmail.trim());
      formBody.append('companyName', formData.companyName.trim());
      formBody.append('companyWebsite', normalizedWebsite);
      formBody.append('industry', formData.industry);
      formBody.append('serviceInterest', formData.serviceInterest);
      formBody.append('hasPayingCustomers', formData.hasPayingCustomers);
      formBody.append('opportunityDescription', formData.opportunityDescription.trim());

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formBody,
        mode: 'no-cors',
      });

      setStatus('success');
      setFormData(INITIAL_FORM);
      setTimeout(() => setStatus('idle'), 6000);
    } catch (error) {
      console.error('Error submitting partnership inquiry:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column — Discovery Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
              Start a Conversation
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy-deep leading-tight mb-4">
              Explore a Sales Partnership
            </h2>
            <p className="text-base text-text-secondary leading-relaxed mb-8">
              If you lead an established AI, SaaS, or cybersecurity company with paying customers and want to discuss your sales goals, share a brief overview below. Commercial terms are tailored and discussed privately.
            </p>

            <div className="rounded-3xl bg-navy p-7 border border-navy-lighter">
              <div className="flex items-center gap-2.5 mb-4">
                <CalendarCheck2 size={18} className="text-purple" />
                <h3 className="font-heading text-base font-bold text-navy-deep">
                  What We Cover in the Discovery Call
                </h3>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                We keep the initial form simple. On our discovery conversation, we&apos;ll align on:
              </p>
              <ul className="space-y-2.5">
                {DISCOVERY_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-xs text-navy-deep">
                    <CheckCircle2 size={14} className="text-purple shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column — Qualification Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-purple/20 shadow-xl shadow-navy-deep/5 p-7 sm:p-10">
              <h3 className="font-heading text-xl font-bold text-navy-deep mb-1">
                Discuss Your Sales Goals
              </h3>
              <p className="text-xs text-text-muted mb-6">
                All inquiries go directly to founder Mamoon at Remedi-X Solutions.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep placeholder:text-text-muted focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessEmail" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Business Email *
                    </label>
                    <input
                      id="businessEmail"
                      type="email"
                      required
                      value={formData.businessEmail}
                      onChange={handleChange('businessEmail')}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep placeholder:text-text-muted focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="companyName" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={handleChange('companyName')}
                      placeholder="Acme Security Inc."
                      className="w-full px-4 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep placeholder:text-text-muted focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="companyWebsite" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Company Website *
                    </label>
                    <input
                      id="companyWebsite"
                      type="text"
                      inputMode="url"
                      required
                      value={formData.companyWebsite}
                      onChange={handleChange('companyWebsite')}
                      placeholder="company.com or https://company.com"
                      className="w-full px-4 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep placeholder:text-text-muted focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="industry" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Industry *
                    </label>
                    <select
                      id="industry"
                      value={formData.industry}
                      onChange={handleChange('industry')}
                      className="w-full px-3.5 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                    >
                      <option value="AI Solutions">AI Solutions</option>
                      <option value="B2B SaaS">B2B SaaS</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Other B2B Technology">Other B2B Tech</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="serviceInterest" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Interested In *
                    </label>
                    <select
                      id="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={handleChange('serviceInterest')}
                      className="w-full px-3.5 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                    >
                      <option value="Contract AE & Full-Cycle Sales">Contract AE</option>
                      <option value="Contract SDR & Pipeline Development">Contract SDR</option>
                      <option value="GTM Development & Market Expansion">GTM Development</option>
                      <option value="Multiple Services">Multiple Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="hasPayingCustomers" className="block text-xs font-semibold text-navy-deep mb-1.5">
                      Paying Customers? *
                    </label>
                    <select
                      id="hasPayingCustomers"
                      value={formData.hasPayingCustomers}
                      onChange={handleChange('hasPayingCustomers')}
                      className="w-full px-3.5 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                    >
                      <option value="Yes">Yes, active paying customers</option>
                      <option value="No">No, pre-revenue / pre-launch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="opportunityDescription" className="block text-xs font-semibold text-navy-deep mb-1.5">
                    Brief Description of the Opportunity *
                  </label>
                  <textarea
                    id="opportunityDescription"
                    rows={4}
                    required
                    value={formData.opportunityDescription}
                    onChange={handleChange('opportunityDescription')}
                    placeholder="Share what your product solves, your target SMB/mid-market buyer, and what you're looking to accomplish..."
                    className="w-full px-4 py-3 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep placeholder:text-text-muted focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/15 resize-none"
                  />
                </div>

                {status === 'success' && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2.5 text-emerald-700 text-sm font-medium">
                    <CheckCircle2 size={18} className="shrink-0" />
                    Inquiry received. Thank you—we&apos;ll follow up shortly to schedule a discovery conversation.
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
                  className="group w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold bg-purple text-white hover:bg-purple-dark transition-all duration-200 shadow-md shadow-purple/20 disabled:opacity-70 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting Inquiry...
                    </>
                  ) : (
                    <>
                      Explore a Sales Partnership
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
