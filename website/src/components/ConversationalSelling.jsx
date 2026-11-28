import { Phone, Mail, GitBranch, Users, RefreshCw, MessageCircle, SearchCheck } from 'lucide-react';

const DISCOVERY_FOCUS = [
  'How their business operates',
  'What their daily workflows look like',
  'Responsibilities of their operational teams',
  'Where inefficiencies occur',
  'What processes are creating bottlenecks',
  'How problems affect revenue, time, staffing, or CX',
  'What they have already tried to solve those problems',
  'Why their current approach may not be working',
  'What happens if the problem remains unresolved',
  'Who is involved in purchasing decisions',
  'What successful implementation would look like',
];

const MULTICHANNEL_PILLARS = [
  {
    icon: Phone,
    title: 'Cold Calling',
    description:
      'Direct, phone-first conversations with SMB and mid-market decision-makers—experienced speaking with C-suite executives, operations leaders, and department heads.',
  },
  {
    icon: Mail,
    title: 'Email Campaigns',
    description:
      'Targeted B2B email campaigns built around defined customer segments, specific operational problems, and relevant commercial solutions.',
  },
  {
    icon: GitBranch,
    title: 'Custom Sales Sequences',
    description:
      'Coordinated outreach combining calls, emails, LinkedIn touchpoints, and follow-ups—customized to the buyer persona, industry, account, and opportunity.',
  },
  {
    icon: Users,
    title: 'LinkedIn Prospecting',
    description:
      'Account research, stakeholder identification, personalized connection requests, direct messages, and thoughtful relationship development.',
  },
  {
    icon: RefreshCw,
    title: 'Follow-Up & Opportunity Development',
    description:
      'Consistent follow-up, re-engagement, discovery scheduling, stakeholder management, and deal progression—never a mass-email blast or meeting-booking mill.',
  },
];

export default function ConversationalSelling() {
  return (
    <section id="conversational-selling" className="py-24 bg-navy-deep text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] bg-purple-dark/15 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Top Philosophy Block */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-light mb-3">
            Our Core Philosophy
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            Conversational Selling. Multichannel Execution.
          </h2>
          <p className="text-lg text-slate-200 leading-relaxed mb-4">
            We believe successful B2B sales start with understanding the business, not delivering a rehearsed product pitch.
          </p>
          <p className="text-base text-slate-300 leading-relaxed">
            Our approach is research-driven, phone-first, consultative, and focused on real business conversations. Rather than immediately presenting product features, we connect your solution to measurable business outcomes—from the first cold call to the final commercial conversation.
          </p>
        </div>

        {/* Discovery + SPIN/MEDDPICC Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* What we uncover */}
          <div className="lg:col-span-7 navy-card rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-purple/20 text-purple-light flex items-center justify-center">
                <SearchCheck size={20} />
              </div>
              <h3 className="font-heading text-xl font-bold text-white">
                What We Uncover in Every Conversation
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DISCOVERY_FOCUS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-200 bg-white/[0.03] rounded-xl px-3.5 py-2.5 border border-white/[0.06]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-light shrink-0 mt-2" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Core Mantra */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="navy-card rounded-3xl p-8 flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple/20 text-purple-light flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  SPIN &amp; MEDDPICC Principles
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                <strong className="text-white">SPIN Selling</strong> guides discovery through situation, problem, implication, and need-payoff questions—helping buyers articulate the operational cost of inaction.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                <strong className="text-white">MEDDPICC</strong> brings discipline around business impact, decision criteria, buying processes, stakeholders, competition, and the path toward a commercial decision.
              </p>
              <p className="text-xs text-slate-400 italic">
                These frameworks support natural conversations rather than replacing them with rigid scripts.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-purple to-purple-dark p-7 shadow-lg shadow-purple/20">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-2">
                Core Philosophy
              </p>
              <p className="font-heading text-2xl font-bold text-white leading-snug">
                Understand the problem. Understand the business. Sell the solution.
              </p>
            </div>
          </div>
        </div>

        {/* Multichannel Sales Execution */}
        <div id="multichannel" className="pt-14 border-t border-white/10">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-light mb-2">
              Multichannel Sales Execution
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
              Outbound Channels Connected to the Entire Sales Cycle
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Remedi-X is not a mass-email blast service or a generic volume appointment-setting agency. We use coordinated outbound channels to initiate real business conversations that build qualified pipeline for your AEs or advance full-cycle opportunities through close.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MULTICHANNEL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="navy-card rounded-2xl p-6 flex flex-col justify-between hover:border-purple-light/40 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-purple/20 text-purple-light flex items-center justify-center mb-4">
                      <Icon size={19} />
                    </div>
                    <h4 className="font-heading text-base font-bold text-white mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
