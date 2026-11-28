import { UserCheck, CheckCircle2 } from 'lucide-react';

const EXPERIENCE_AREAS = [
  'Cold calling and phone-first business development',
  'SMB and mid-market selling',
  'Multichannel outbound prospecting',
  'GTM execution and market development',
  'Engagement with C-suite executives and operations leaders',
  'Understanding operational workflows and bottlenecks',
  'Consultative discovery and product demonstrations',
  'Stakeholder management and complex buying processes',
  'Advancing opportunities throughout the sales cycle',
  'Implementation requirements and customer expectations',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-navy border-t border-navy-lighter/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-xs font-semibold text-purple mb-5">
              <UserCheck size={14} />
              Founder-Led Sales Execution
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy-deep leading-tight mb-5">
              10 Years of Sales Experience. Built Around Understanding the Business.
            </h2>

            <p className="text-base text-text-secondary leading-relaxed mb-4">
              Remedi-X was founded around a straightforward approach to selling: understand the customer&apos;s business, uncover the problem, and demonstrate how a solution can address it.
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-4">
              Our founder brings 10 years of hands-on B2B sales experience across cybersecurity, InsurTech, AI solutions, and B2B technology—engaging directly with C-suite executives, operations leaders, and department stakeholders.
            </p>

            <p className="text-base text-text-secondary leading-relaxed">
              Rooted in SPIN Selling and MEDDPICC principles, our approach recognizes that selling a solution means more than demonstrating product capabilities. It requires understanding what happens inside a customer&apos;s organization, the operational changes required for adoption, how different stakeholders are affected, and what the customer expects after implementation. We focus on communicating business value, not simply technical features.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-navy-lighter shadow-2xs">
            <h3 className="font-heading text-lg font-bold text-navy-deep mb-2">
              Core Operating Experience
            </h3>
            <p className="text-sm text-text-secondary mb-6">
              Direct, founder-led execution across the full B2B revenue cycle:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {EXPERIENCE_AREAS.map((area) => (
                <div key={area} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple shrink-0 mt-0.5" />
                  <span className="text-sm text-navy-deep leading-snug">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
