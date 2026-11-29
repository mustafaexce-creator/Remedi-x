import { CheckCircle2 } from 'lucide-react';

const EXPERIENCE_AREAS = [
  'High-volume cold calling and business development',
  'Full-cycle and consultative selling',
  'GTM strategy and new market development',
  'Selling AI, cybersecurity and insurance solutions',
  'C-suite and operational decision-maker engagement',
  'Product demonstrations and business case development',
  'Managing multiple stakeholders and complex buying processes',
  'Opportunity development, negotiation and closing',
];

const ACCOMPLISHMENTS = [
  {
    metric: '$500K',
    title: 'Closed Revenue Contribution',
    detail: 'Within 90 days at Unitary.AI',
  },
  {
    metric: '$15K–$70K',
    title: 'Annual Contract Values',
    detail: 'Across the last four years of B2B sales',
  },
  {
    metric: '100%+',
    title: 'Quota Attainment',
    detail: 'Over the last four years in B2B sales',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-navy-lighter/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Two-Column Founder Narrative & Core Sales Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
              Founder-Led Sales Execution
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              10 Years in Sales. From Prospecting to Close.
            </h2>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
              <p>
                Remedi-X Solutions was founded by Mamoon Mahdi, bringing 10 years of sales experience, including seven years of cold calling, across mortgage lending, insurance, cybersecurity and AI solutions.
              </p>
              <p>
                His experience ranges from high-volume outbound prospecting to consultative selling, product demonstrations and managing complex B2B sales opportunities.
              </p>
              <p>
                Every engagement is managed directly by the founder, from understanding your product and developing the sales approach to carrying out the agreed responsibilities.
              </p>
            </div>
          </div>

          {/* Right Column (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <h3 className="font-heading text-lg font-bold text-[#0F172A]">
              Core Sales Experience
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPERIENCE_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-[#8B3DFF] shrink-0 mt-0.5" />
                  <span className="text-[14px] text-[#334155] leading-snug">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Three-Column Professional Sales Accomplishments Row */}
        <div className="mt-10 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 border-b border-[#E2E8F0]">
            <h3 className="font-heading text-base sm:text-lg font-bold text-[#0F172A]">
              Professional Sales Accomplishments
            </h3>
            <p className="text-xs text-[#64748B]">
              Prior career results achieved by Mamoon Mahdi—not Remedi-X client results.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {ACCOMPLISHMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-6"
              >
                <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#7C3AED]">
                  {item.metric}
                </p>
                <p className="mt-2 text-sm font-bold text-[#0F172A]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
