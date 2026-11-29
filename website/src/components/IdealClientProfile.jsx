import { Cpu, Cloud, Settings, CheckCircle2, Building2 } from 'lucide-react';

const INDUSTRIES = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence',
    description:
      'AI products, platforms and applications serving businesses across a range of industries.',
  },
  {
    icon: Cloud,
    title: 'B2B SaaS',
    description:
      'Cloud-based software products serving different industries, departments and business functions.',
  },
  {
    icon: Settings,
    title: 'Business & Operational Technology',
    description:
      'Specialized technology solutions, including InsurTech, industry-specific platforms and business automation.',
  },
];

const PARTNERSHIP_FOCUS = [
  'Understanding your product and the problem it solves',
  'Identifying new market opportunities',
  'Developing or refining your target customer profile',
  'Establishing shared sales goals and responsibilities',
  'Collaborating on product knowledge and buyer support',
  'Reviewing buyer feedback and adjusting based on results',
];

export default function IdealClientProfile() {
  return (
    <section id="icp" className="py-20 lg:py-24 bg-[#F8FAFC] border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
            Who We Work With
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
            Built for B2B Technology Companies
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Remedi-X works with startups and established companies looking to bring products to market, acquire new customers or grow sales.
          </p>
        </div>

        {/* Three Industry Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F5F0FF] flex items-center justify-center text-[#8B3DFF]">
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 font-heading text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-[13.5px] text-[#64748B]">
          We&apos;re also open to working with companies outside these categories.
        </p>

        {/* Partnership Fit + Segment Focus */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: What Makes a Strong Partnership */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-8 lg:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-tight text-[#0F172A]">
                What Makes a Strong Partnership
              </h3>
              <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
                We work with founders and sales leaders at different stages of growth, from bringing a new product to market to expanding an existing sales operation.
              </p>
              <p className="mt-5 text-[15px] font-semibold text-[#0F172A]">
                Together, we focus on:
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {PARTNERSHIP_FOCUS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="text-[#8B3DFF] shrink-0 mt-0.5" />
                    <span className="text-[14.5px] text-[#1E293B] font-medium leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-[#F1F5F9] text-[13.5px] text-[#64748B]">
              Every partnership begins with a conversation about your business and what you&apos;re looking to accomplish.
            </p>
          </div>

          {/* Right: Segment Focus */}
          <div className="lg:col-span-5 bg-[#0F1322] text-white rounded-2xl border border-[#1E263B] p-8 lg:p-10 flex flex-col justify-start">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A855F7]">
              <Building2 size={15} />
              <span>Target Market Focus</span>
            </div>
            <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white">
              SMB, Mid-Market &amp; Enterprise
            </h3>
            <p className="mt-3 text-[15px] text-[#94A3B8] leading-relaxed">
              We are open to sales opportunities across all three market segments.
            </p>

            <hr className="my-6 border-[#1E293B]" />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#A855F7] shrink-0 mt-0.5" />
                <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
                  Sales approaches are built around your product, industry and target buyers.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#A855F7] shrink-0 mt-0.5" />
                <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
                  Engagements reflect your sales cycle, buying process and business needs.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#A855F7] shrink-0 mt-0.5" />
                <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
                  Scope, timelines and performance expectations are established together during discovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
