import { ArrowRight, PhoneCall, MessageSquareText, Target, Layers, CheckCircle2 } from 'lucide-react';

const EXECUTION_STAGES = [
  {
    step: '01',
    title: 'Account & Buyer Research',
    detail: 'ICP alignment, stakeholder mapping, and operational pain-point hypotheses.',
  },
  {
    step: '02',
    title: 'Phone-First Multichannel',
    detail: 'Direct cold calling paired with targeted email and LinkedIn sequences.',
  },
  {
    step: '03',
    title: 'Conversational Qualification & Discovery',
    detail: 'SPIN Selling & MEDDPICC conversations focused on measurable business impact.',
  },
  {
    step: '04',
    title: 'Pipeline Handoff or Full-Cycle Demos',
    detail: 'Transition qualified opportunities to your AEs, or lead demos and stakeholder alignment directly.',
  },
  {
    step: '05',
    title: 'Commercial Progression & Close',
    detail: 'Proposal coordination, objection resolution, negotiation, and CRM visibility.',
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-white via-navy/60 to-white"
    >
      {/* Subtle ambient purple accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 right-[-10%] w-[520px] h-[520px] bg-purple/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-[-8%] w-[420px] h-[420px] bg-purple-light/6 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Positioning & Value Prop */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple/8 border border-purple/20 text-xs font-semibold text-purple mb-6">
              <span className="w-2 h-2 rounded-full bg-purple" />
              Founder-Led B2B Sales Execution • SMB &amp; Mid-Market
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-navy-deep tracking-tight leading-[1.08] mb-5">
              Conversational Selling.{' '}
              <span className="bg-gradient-to-r from-purple via-purple-dark to-purple-light bg-clip-text text-transparent">
                Full-Cycle Sales Execution.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-navy-deep/90 mb-5 leading-snug">
              Contract AE, SDR and GTM services for established AI, SaaS and cybersecurity companies.
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-5 max-w-2xl">
              Remedi-X helps established B2B technology companies expand into SMB and mid-market accounts through phone-first prospecting, multichannel outreach, consultative discovery, and full-cycle sales execution.
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-2xl">
              Our approach is built around understanding the buyer&apos;s business, identifying operational pain points, and positioning solutions around the problems they actually solve.{' '}
              <strong className="font-semibold text-navy-deep">
                We are not a generic appointment-setting agency.
              </strong>{' '}
              Whether developing qualified pipeline for your existing Account Executives or owning deals end-to-end through close, we engage stakeholders through real business conversations.
            </p>

            {/* Primary Industries */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mr-1">
                Primary Industries:
              </span>
              {['Artificial Intelligence Solutions', 'B2B SaaS', 'Cybersecurity'].map((industry) => (
                <span
                  key={industry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-navy-lighter text-xs font-semibold text-navy-deep shadow-2xs"
                >
                  <CheckCircle2 size={13} className="text-purple" />
                  {industry}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-semibold bg-purple text-white hover:bg-purple-dark transition-all duration-200 shadow-lg shadow-purple/20 hover:shadow-xl hover:shadow-purple/30"
              >
                Explore a Sales Partnership
                <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-semibold bg-white text-navy-deep border border-navy-lighter hover:border-purple/40 hover:bg-purple/5 transition-all duration-200"
              >
                Discuss Your Sales Goals
              </a>
            </div>
          </div>

          {/* Right Column — Full-Cycle Execution Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-navy-deep text-white p-7 sm:p-8 shadow-2xl shadow-navy-deep/15 border border-white/10">
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-purple-light mb-1">
                    Flexible Sales Capacity
                  </p>
                  <h2 className="font-heading text-xl font-bold text-white">
                    Pipeline Development to Close
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-purple/20 border border-purple/30 flex items-center justify-center text-purple-light shrink-0">
                  <PhoneCall size={20} />
                </div>
              </div>

              <div className="space-y-4">
                {EXECUTION_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-white/[0.04] border border-white/[0.07]"
                  >
                    <span className="font-heading text-xs font-bold text-purple-light bg-purple/15 border border-purple/30 rounded-lg px-2 py-1 shrink-0 mt-0.5">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 mt-6 pt-5 border-t border-white/10 text-center">
                <div className="p-2.5 rounded-xl bg-white/[0.03]">
                  <Target size={16} className="text-purple-light mx-auto mb-1" />
                  <p className="text-[11px] font-medium text-slate-200">SMB &amp; Mid-Market</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03]">
                  <MessageSquareText size={16} className="text-purple-light mx-auto mb-1" />
                  <p className="text-[11px] font-medium text-slate-200">SPIN &amp; MEDDPICC</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03]">
                  <Layers size={16} className="text-purple-light mx-auto mb-1" />
                  <p className="text-[11px] font-medium text-slate-200">CRM Visibility</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
