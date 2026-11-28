import { Cpu, Cloud, ShieldCheck, CheckCircle2, XCircle, Building2 } from 'lucide-react';

const INDUSTRIES = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence Solutions',
    description:
      'Applied AI platforms and workflow tools solving concrete operational, analytical, or customer-facing business problems.',
  },
  {
    icon: Cloud,
    title: 'B2B SaaS',
    description:
      'Established software products with clear commercial value, repeatable onboarding, and measurable ROI for business teams.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description:
      'Security solutions protecting SMB and mid-market organizations where buyers need clarity on risk, operations, and adoption.',
  },
];

const IDEAL_CLIENT_CRITERIA = [
  'An established, commercially available product or service',
  'Existing paying customers',
  'Proven customer use cases',
  'A defined business problem their solution addresses',
  'Evidence that buyers are willing to pay',
  'Clear pricing or an established proposal process',
  'A realistic sales cycle',
  'The ability to onboard and support new customers',
  'A willingness to collaborate on sales execution',
];

export default function IdealClientProfile() {
  return (
    <section id="icp" className="py-24 bg-navy border-y border-navy-lighter/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
            Who We Work With
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep leading-tight mb-4">
            Built for Commercially Proven B2B Technology Companies
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            Remedi-X partners with established companies that already have a validated offering and paying customers. We are not looking to test unvalidated ideas or products that have never been sold.
          </p>
        </div>

        {/* Industries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 border border-navy-lighter shadow-2xs hover:border-purple/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-purple/10 text-purple flex items-center justify-center mb-5">
                  <Icon size={24} />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-deep mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-text-muted mb-12 -mt-8">
          We may also consider closely related B2B technology products that fit our remote, phone-first selling experience.
        </p>

        {/* Qualification Checklist + Segment Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Ideal Client Checklist */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-navy-lighter shadow-2xs">
            <h3 className="font-heading text-xl font-bold text-navy-deep mb-2">
              Ideal Client Profile
            </h3>
            <p className="text-sm text-text-secondary mb-6">
              Our strongest partnerships happen with founders, Heads of Sales, VPs of Sales, and CROs whose organizations have:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {IDEAL_CLIENT_CRITERIA.map((criterion) => (
                <div key={criterion} className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-purple shrink-0 mt-0.5" />
                  <span className="text-sm text-navy-deep font-medium leading-snug">
                    {criterion}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Segment Focus */}
          <div className="lg:col-span-5 bg-navy-deep text-white rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-light mb-3">
                <Building2 size={15} />
                Target Market Focus
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">
                SMB &amp; Mid-Market Selling
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                We favor products that can be sold through remote, phone-first, multichannel B2B selling into small and mid-market businesses.
              </p>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-light shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Open to companies that also serve enterprise customers, provided our assigned sales focus is SMB or mid-market.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-light shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-200 leading-relaxed">
                    The hiring company does not have to be small—what matters is the customer segment we are selling into.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <XCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed">
                    We do not prioritize enterprise sales motions with multi-year procurement cycles, multiple corporate approval layers, or heavy trade-show dependence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
