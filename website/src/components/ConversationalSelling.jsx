import { Phone, Mail, GitBranch, Users, RefreshCw, MessageCircle, SearchCheck } from 'lucide-react';

const DISCOVERY_FOCUS = [
  'How the business operates',
  'Daily workflows and team responsibilities',
  'Existing processes and technology',
  'Operational challenges and bottlenecks',
  'Impact on revenue, costs, time and staffing',
  'Previous attempts to solve the problem',
  'Decision-makers and purchasing processes',
  'Desired outcomes and implementation expectations',
];

const MULTICHANNEL_PILLARS = [
  {
    icon: Phone,
    title: 'Cold Calling',
    description:
      'Direct conversations with decision-makers, from high-volume appointment setting to consultative prospecting.',
  },
  {
    icon: Mail,
    title: 'Email Campaigns',
    description:
      'Targeted email campaigns based on buyer roles, business needs and relevant buying signals.',
  },
  {
    icon: GitBranch,
    title: 'Custom Sales Sequences',
    description:
      'Coordinated calls, emails, LinkedIn messages and follow-ups.',
  },
  {
    icon: Users,
    title: 'LinkedIn Prospecting',
    description:
      'Account research, decision-maker identification, personalized outreach and relationship development.',
  },
  {
    icon: RefreshCw,
    title: 'Follow-Up & Opportunity Development',
    description:
      'Re-engaging prospects, maintaining relationships and moving active opportunities forward.',
  },
];

export default function ConversationalSelling() {
  return (
    <section id="conversational-selling" className="py-20 lg:py-24 bg-[#0B0F1A] text-white border-y border-[#1B2236] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] bg-purple-dark/10 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top Philosophy Block */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A855F7] mb-3">
            Our Core Philosophy
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.12] mb-4">
            Conversational Selling.
            <br />
            Multichannel Execution.
          </h2>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed mb-3.5">
            We believe successful B2B sales start with understanding the customer&apos;s business, not delivering a rehearsed product pitch.
          </p>
          <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
            Our approach focuses on understanding how businesses operate, identifying their challenges and connecting your product to the problems it solves.
          </p>
        </div>

        {/* Discovery + SPIN/MEDDPICC Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20 items-stretch">
          {/* What we uncover */}
          <div className="lg:col-span-7 bg-[#111625] rounded-2xl border border-[#222A40] p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-[#23193B] border border-[#3B2667] text-[#A855F7] flex items-center justify-center shrink-0">
                <SearchCheck size={17} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                What We Uncover Through Discovery
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {DISCOVERY_FOCUS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#E2E8F0] bg-[#161D30] rounded-xl px-4 py-3.5 border border-[#232C44] leading-snug"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shrink-0 mt-2" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Core Mantra */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#111625] rounded-2xl border border-[#222A40] p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-lg bg-[#23193B] border border-[#3B2667] text-[#A855F7] flex items-center justify-center shrink-0">
                    <MessageCircle size={17} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                    SPIN &amp; MEDDPICC Principles
                  </h3>
                </div>
                <div className="space-y-5 text-[14px] leading-relaxed">
                  <p className="text-[#CBD5E1]">
                    <strong className="font-semibold text-white">SPIN Selling</strong> helps us understand the buyer&apos;s situation, uncover problems, explore their impact and establish the value of solving them.
                  </p>
                  <p className="text-[#CBD5E1]">
                    <strong className="font-semibold text-white">MEDDPICC</strong> helps us assess business impact, identify decision-makers, understand buying criteria and manage opportunities throughout the sales cycle.
                  </p>
                </div>
              </div>
              <p className="mt-6 pt-4 border-t border-[#1E263B] text-xs italic text-[#94A3B8] leading-relaxed">
                These frameworks support natural conversations rather than replacing them with rigid scripts.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#8B3DFF] p-6 sm:p-7 shadow-[0_12px_32px_-4px_rgba(139,61,255,0.45)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9D5FF] mb-2">
                Core Philosophy
              </p>
              <p className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                Understand the problem. Understand the business. Sell the solution.
              </p>
            </div>
          </div>
        </div>

        {/* Multichannel Sales Execution */}
        <div id="multichannel" className="pt-20 lg:pt-24 border-t border-[#1E263B]">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A855F7] mb-3">
              Multichannel Sales Execution
            </p>
            <h3 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.15] mb-4">
              Outbound Channels Connected to the Entire Sales Cycle
            </h3>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              We combine direct outreach with AI-assisted research to reach decision-makers, build pipeline and advance active deals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MULTICHANNEL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#111625] border border-[#222A40] rounded-2xl p-6 flex flex-col hover:border-[#A855F7]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#23193B] border border-[#3B2667] text-[#A855F7] flex items-center justify-center">
                    <Icon size={17} />
                  </div>
                  <h4 className="mt-5 font-heading text-[15px] font-bold text-white leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="mt-2.5 text-[13.5px] text-[#94A3B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
