import { Search, Crosshair, Rocket, LineChart } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Understand',
    description:
      "Learn your product, pricing, competitors, buyer profiles and implementation needs. Review previous sales efforts, when available, to understand what has and hasn't worked.",
  },
  {
    number: '02',
    icon: Crosshair,
    title: 'Prepare',
    description:
      'Identify target accounts and buyers, develop messaging, prepare campaigns and set up the CRM, outreach tools and product resources needed to start selling.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Execute',
    description:
      'Conduct outreach, engage buyers, develop and manage opportunities, and carry out the agreed sales responsibilities.',
  },
  {
    number: '04',
    icon: LineChart,
    title: 'Measure & Refine',
    description:
      "Review sales activity, buyer feedback, conversion rates, pipeline and revenue. Keep what works, identify barriers and adjust what doesn't.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
            Our Process
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
            Understand. Prepare. Execute. Refine.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Every engagement starts with learning your business and determining how we can contribute to your sales goals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F0FF] flex items-center justify-center text-[#8B3DFF]">
                    <Icon size={17} />
                  </div>
                  <span className="text-sm font-semibold text-[#CBD5E1] tracking-wider">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] text-[#475569] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
