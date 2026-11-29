import { useState } from 'react';
import { Briefcase, PhoneOutgoing, Compass, Check, ArrowRight, Info } from 'lucide-react';

const SERVICE_AE_CAPABILITIES = [
  'Account development and prospecting',
  'Inbound and outbound opportunity management',
  'Consultative discovery and qualification',
  'Product demonstrations and business needs analysis',
  'Stakeholder engagement and multithreading',
  'Objection handling and follow-up',
  'Proposals, negotiation and closing',
  'CRM management and pipeline reporting',
];

const SERVICE_SDR_CAPABILITIES = [
  'High-volume cold calling',
  'Appointment setting and pipeline development',
  'Account research and buyer identification',
  'Targeted email campaigns',
  'LinkedIn prospecting and custom sales sequences',
  'Conversational discovery and qualification',
  'Follow-up and structured AE handoffs',
  'CRM activity and performance reporting',
];

const SERVICE_GTM_CAPABILITIES = [
  'Market and competitive research',
  'Identifying new industries and market opportunities',
  'ICP development and target-account selection',
  'Buyer personas and business pain-point research',
  'Product positioning and sales messaging',
  'AI-assisted research and campaign development',
  'Live outbound prospecting and market testing',
  'Buyer feedback and sales strategy refinement',
];

export default function Services() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'ae' | 'sdr' | 'gtm'

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
              Our Three Primary Services
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-navy-deep leading-[1.15] mb-4">
              Sales Services Built Around Your Business
            </h2>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              Full-cycle sales, outbound prospecting and market development. Each service can operate independently or as part of a broader sales engagement.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-navy border border-navy-lighter self-start shrink-0">
            {[
              { id: 'all', label: 'All Three' },
              { id: 'ae', label: 'AE Services' },
              { id: 'sdr', label: 'SDR Services' },
              { id: 'gtm', label: 'GTM' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-150 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-navy-deep text-white shadow-sm'
                    : 'text-text-secondary hover:text-navy-deep'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards */}
        <div
          className={`grid gap-6 items-stretch ${
            activeTab === 'all'
              ? 'grid-cols-1 lg:grid-cols-3'
              : 'grid-cols-1 max-w-xl mx-auto'
          }`}
        >
          {/* Service 1: AE Services */}
          {(activeTab === 'all' || activeTab === 'ae') && (
            <article
              id="service-ae"
              className="scroll-mt-24 rounded-2xl border-2 border-purple/25 bg-white p-7 lg:p-8 shadow-[0_8px_30px_rgba(145,71,255,0.08)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-purple text-white flex items-center justify-center shadow-sm shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple/10 text-purple border border-purple/20">
                    Service 01
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2 leading-snug">
                  Fractional &amp; Contract Account Executive
                </h3>
                <p className="text-[13.5px] font-semibold text-purple mb-3.5 leading-snug">
                  Own sales opportunities from first conversation to close.
                </p>

                <p className="text-[14.5px] text-text-secondary leading-relaxed mb-6">
                  We manage active sales opportunities, develop new business and work directly with buyers throughout the sales cycle. We can operate independently, work alongside your existing team, or focus on a specific product line.
                </p>

                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-navy-deep mb-3.5">
                  Core Capabilities
                </h4>
                <ul className="space-y-2.5 mb-7">
                  {SERVICE_AE_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-[13.5px] text-text-secondary leading-snug">
                      <Check size={15} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-purple/5 border border-purple/20 text-[13px] text-text-secondary leading-relaxed flex items-start gap-2.5">
                  <Info size={16} className="text-purple shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-navy-deep font-semibold">Full-Cycle Ownership:</strong>{' '}
                    We take responsibility for the agreed stages of your sales process, from developing new opportunities to closing business.
                  </div>
                </div>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Explore AE Services
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          )}

          {/* Service 2: SDR Services */}
          {(activeTab === 'all' || activeTab === 'sdr') && (
            <article
              id="service-sdr"
              className="scroll-mt-24 rounded-2xl border border-navy-lighter bg-white p-7 lg:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-purple/10 text-purple flex items-center justify-center shrink-0">
                    <PhoneOutgoing size={20} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple/10 text-purple">
                    Service 02
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2 leading-snug">
                  Fractional &amp; Contract SDR
                </h3>
                <p className="text-[13.5px] font-semibold text-purple mb-3.5 leading-snug">
                  Build pipeline and get in front of the right buyers.
                </p>

                <p className="text-[14.5px] text-text-secondary leading-relaxed mb-6">
                  We provide outbound sales capacity for companies that need more appointments, qualified opportunities or additional support for their Account Executives.
                </p>

                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-navy-deep mb-3.5">
                  Core Capabilities
                </h4>
                <ul className="space-y-2.5 mb-7">
                  {SERVICE_SDR_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-[13.5px] text-text-secondary leading-snug">
                      <Check size={15} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-navy border border-navy-lighter text-[13px] text-text-secondary leading-relaxed flex items-start gap-2.5">
                  <Info size={16} className="text-purple shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-navy-deep font-semibold">Flexible Outbound:</strong>{' '}
                    From high-volume appointment setting to deeper account research and qualification, we work around your sales team&apos;s needs.
                  </div>
                </div>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Explore SDR Services
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          )}

          {/* Service 3: GTM Execution */}
          {(activeTab === 'all' || activeTab === 'gtm') && (
            <article
              id="service-gtm"
              className="scroll-mt-24 rounded-2xl border border-navy-lighter bg-white p-7 lg:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-navy-deep text-white flex items-center justify-center shrink-0">
                    <Compass size={20} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-navy-deep text-white">
                    Service 03
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2 leading-snug">
                  GTM Execution &amp; Market Expansion
                </h3>
                <p className="text-[13.5px] font-semibold text-purple mb-3.5 leading-snug">
                  Find what works. Understand why. Build around it.
                </p>

                <p className="text-[14.5px] text-text-secondary leading-relaxed mb-6">
                  We help companies bring products to market, identify new customers and develop sales strategies through research and direct conversations with potential buyers.
                </p>

                <h4 className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-navy-deep mb-3.5">
                  Core Capabilities
                </h4>
                <ul className="space-y-2.5 mb-7">
                  {SERVICE_GTM_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-[13.5px] text-text-secondary leading-snug">
                      <Check size={15} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-navy border border-navy-lighter text-[13px] text-text-secondary leading-relaxed flex items-start gap-2.5">
                  <Info size={16} className="text-text-muted shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-navy-deep font-semibold">Research to Execution:</strong>{' '}
                    We test product positioning and messaging through live outbound campaigns, then refine the sales strategy based on buyer feedback.
                  </div>
                </div>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Discuss Market Expansion
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
