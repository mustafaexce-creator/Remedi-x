import { ArrowRight, CheckCircle2 } from 'lucide-react';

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
              Founder-Led B2B Sales Execution
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-navy-deep tracking-tight leading-[1.08] mb-5">
              Conversational Selling.{' '}
              <span className="bg-gradient-to-r from-purple via-purple-dark to-purple-light bg-clip-text text-transparent">
                Full-Cycle Sales Execution.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-navy-deep/90 mb-5 leading-snug">
              Fractional &amp; Contract AE, SDR, and GTM services for AI, SaaS, and B2B technology companies.
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-5 max-w-2xl">
              Remedi-X provides experienced sales support for companies looking to close more business, enter new markets or build their sales pipeline. We handle everything from prospecting and discovery to product demonstrations, negotiation and closing, or work alongside your existing sales team.
            </p>

            <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-2xl">
              Our approach is built around understanding the buyer&apos;s business and positioning solutions around the problems they actually solve, engaging stakeholders through real business conversations.
            </p>

            {/* Focus Areas */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mr-1">
                Focus Areas:
              </span>
              {['Artificial Intelligence', 'B2B SaaS', 'Business & Operational Technology'].map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-navy-lighter text-xs font-semibold text-navy-deep shadow-2xs"
                >
                  <CheckCircle2 size={13} className="text-purple" />
                  {area}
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
                View Services
              </a>
            </div>
          </div>

          {/* Right Column — Founder Hero Portrait */}
          <div className="lg:col-span-5 relative">
            {/* Top-right ambient purple glow behind card */}
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-purple/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative rounded-3xl bg-white border border-purple/25 shadow-[0_20px_60px_-15px_rgba(145,71,255,0.22),0_10px_30px_-15px_rgba(19,27,43,0.12)] overflow-hidden">
              <div className="relative aspect-[4/3.6] bg-gradient-to-b from-navy via-white to-white overflow-hidden">
                <img
                  src="/founder-hero.webp"
                  alt="Mamoon — Founder of Remedi-X Solutions"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_92%] scale-[1.34] origin-bottom"
                />
                {/* Subtle top-right purple atmospheric accent */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_92%_8%,rgba(145,71,255,0.18)_0%,rgba(166,109,255,0.06)_32%,transparent_60%)] pointer-events-none" />
              </div>

              {/* Navy Footer Strip */}
              <div className="bg-navy-deep text-white px-6 py-5 border-t border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-purple-light">
                  Founder-Led Execution
                </p>
                <p className="font-heading text-base font-bold text-white mt-0.5">
                  10 Years of Sales Experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
