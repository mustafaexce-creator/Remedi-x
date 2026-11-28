import { useState } from 'react';
import { Briefcase, PhoneOutgoing, Compass, Check, ArrowRight, AlertCircle } from 'lucide-react';

const SERVICE_AE_CAPABILITIES = [
  'Target-account prospecting',
  'Cold calling & email outreach',
  'Custom multichannel sales sequences',
  'Personalized LinkedIn outreach',
  'Buyer persona & stakeholder mapping',
  'Consultative discovery & qualification',
  'Product demonstrations',
  'Business needs analysis',
  'Objection handling',
  'Stakeholder engagement',
  'Commercial discussions & proposals',
  'Negotiation within agreed authority',
  'Opportunity management & closing',
  'CRM management & pipeline visibility',
];

const SERVICE_SDR_CAPABILITIES = [
  'Target-account & buyer research',
  'Phone-first cold calling',
  'Targeted B2B email campaigns',
  'Custom multichannel outreach sequences',
  'Personalized LinkedIn prospecting',
  'Decision-maker identification',
  'Conversational pain-point discovery',
  'SPIN & MEDDPICC-informed qualification',
  'Multi-touch follow-up & re-engagement',
  'Opportunity & context documentation',
  'Structured handoff to internal AEs',
  'CRM activity & pipeline tracking',
];

const SERVICE_GTM_CAPABILITIES = [
  'Market & competitive positioning research',
  'ICP research and refinement',
  'Target-account selection',
  'Buyer persona development',
  'Operational pain-point identification',
  'Product positioning around business value',
  'Multichannel outreach development',
  'Messaging experimentation & iteration',
  'Hands-on cold calling & email outreach',
  'Identifying buyer objections & barriers',
  'Measuring response & conversion patterns',
  'Documenting findings & recommendations',
];

export default function Services() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'ae' | 'sdr' | 'gtm'

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
              Our Three Primary Services
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep leading-tight mb-4">
              Three Defined Services. Built Around Your Sales Team&apos;s Needs.
            </h2>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              Whether you need full-cycle closing capacity, conversational pipeline development for your existing AEs, or hands-on GTM execution in a new market, we do the selling work directly.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap p-1.5 rounded-xl bg-navy border border-navy-lighter self-start gap-1">
            {[
              { id: 'all', label: 'All Three' },
              { id: 'ae', label: 'Contract AE' },
              { id: 'sdr', label: 'Contract SDR' },
              { id: 'gtm', label: 'GTM Development' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-navy-deep text-white shadow-xs'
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
          className={`grid gap-7 ${
            activeTab === 'all'
              ? 'grid-cols-1 lg:grid-cols-3'
              : 'grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* Service 1: Contract AE */}
          {(activeTab === 'all' || activeTab === 'ae') && (
            <article
              id="service-ae"
              className="scroll-mt-24 rounded-3xl border border-navy-lighter bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-purple/10 text-purple flex items-center justify-center">
                    <Briefcase size={23} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple/10 text-purple">
                    Service 01
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2">
                  Contract Account Executive &amp; Full-Cycle Sales
                </h3>
                <p className="text-xs font-semibold text-purple mb-4">
                  Additional full-cycle sales capacity without immediately expanding permanent headcount.
                </p>

                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  Prospecting, discovery, product demonstrations, stakeholder engagement, negotiation, and closing for established companies with a proven product and functioning business model.
                </p>
                <p className="text-xs text-text-secondary leading-relaxed mb-5">
                  For multi-product companies struggling to focus outbound efforts, we can isolate one commercially attractive offering, target the right buyers, and run a focused full-cycle campaign.
                </p>

                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-deep mb-3">
                  Core Capabilities
                </h4>
                <ul className="space-y-2 mb-6">
                  {SERVICE_AE_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-text-secondary">
                      <Check size={14} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-navy-lighter space-y-4">
                <div className="p-3.5 rounded-2xl bg-navy text-xs text-text-secondary leading-relaxed">
                  <strong className="text-navy-deep font-semibold">End-to-End Ownership:</strong>{' '}
                  Defined account ownership, sales expectations, and reporting—participating directly across the entire cycle to move opportunities toward revenue.
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Explore Contract AE
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          )}

          {/* Service 2: Contract SDR */}
          {(activeTab === 'all' || activeTab === 'sdr') && (
            <article
              id="service-sdr"
              className="scroll-mt-24 rounded-3xl border border-purple/25 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between ring-1 ring-purple/10"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-purple text-white flex items-center justify-center">
                    <PhoneOutgoing size={23} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple/10 text-purple">
                    Service 02
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2">
                  Contract SDR &amp; Pipeline Development
                </h3>
                <p className="text-xs font-semibold text-purple mb-4">
                  Qualified pipeline built for teams with Account Executives already in place.
                </p>

                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  Phone-first prospecting, account research, multichannel outreach, conversational qualification, and pipeline development for companies whose Account Executives handle demos, negotiation, and closing.
                </p>
                <p className="text-xs text-text-secondary leading-relaxed mb-5">
                  Instead of flooding calendars with unvetted meetings, we engage decision-makers around real operational pain points, qualify business fit, and hand over documented context your AEs can advance immediately.
                </p>

                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-deep mb-3">
                  Core Capabilities
                </h4>
                <ul className="space-y-2 mb-6">
                  {SERVICE_SDR_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-text-secondary">
                      <Check size={14} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-navy-lighter space-y-4">
                <div className="p-3.5 rounded-2xl bg-purple/5 border border-purple/15 text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                  <AlertCircle size={15} className="text-purple shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-navy-deep font-semibold">Not a Generic Appointment Setter:</strong>{' '}
                    We focus on conversational qualification and real pipeline development—never high-volume, script-read meeting quotas.
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Explore Contract SDR
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          )}

          {/* Service 3: GTM Development */}
          {(activeTab === 'all' || activeTab === 'gtm') && (
            <article
              id="service-gtm"
              className="scroll-mt-24 rounded-3xl border border-navy-lighter bg-navy/40 p-7 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-navy-deep text-white flex items-center justify-center">
                    <Compass size={23} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-navy-deep text-white">
                    Service 03
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-navy-deep mb-2">
                  GTM Development &amp; Market Expansion
                </h3>
                <p className="text-xs font-semibold text-purple mb-4">
                  Find what works. Understand why. Build around it.
                </p>

                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  Market research, ICP development, product positioning, messaging experimentation, and hands-on outbound sales execution for companies entering new markets or expanding into new segments.
                </p>
                <p className="text-xs text-text-secondary leading-relaxed mb-5">
                  The focus is hands-on execution rather than theoretical consulting. We run live outbound campaigns, capture buyer objections, and document which positioning actually produces opportunities.
                </p>

                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-deep mb-3">
                  Core Capabilities
                </h4>
                <ul className="space-y-2 mb-6">
                  {SERVICE_GTM_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-text-secondary">
                      <Check size={14} className="text-purple shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-navy-lighter space-y-4">
                <div className="p-3.5 rounded-2xl bg-white border border-purple/15 text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                  <AlertCircle size={15} className="text-purple shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-navy-deep font-semibold">Direct Execution:</strong>{' '}
                    We do not offer internal employee training or SDR team management—we execute the outbound work ourselves.
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple hover:text-purple-dark transition-colors"
                >
                  Discuss Market Expansion
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
