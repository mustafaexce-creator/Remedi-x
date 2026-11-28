import { Search, Crosshair, Rocket, LineChart } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Understand',
    description:
      'Learn about your product, existing customers, sales process, previous outreach efforts, pricing, and historical sales results. Understand what has been tried, what happened, and what you want to accomplish.',
  },
  {
    number: '02',
    icon: Crosshair,
    title: 'Identify',
    description:
      'Determine the best product or service to focus on, identify the relevant customer segment, and select the buyers most likely to experience the problem being solved—narrowing multi-product portfolios into a focused campaign.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Execute',
    description:
      'Conduct account research, cold calling, email outreach, custom sequences, LinkedIn prospecting, consultative discovery, product demonstrations, and active opportunity management.',
  },
  {
    number: '04',
    icon: LineChart,
    title: 'Measure & Refine',
    description:
      'Track campaign activity, buyer conversations, qualified opportunities, conversion rates, pipeline, and attributable revenue. Identify what works, what doesn’t, and why—refining the approach with real market feedback.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
            Our Process
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep leading-tight mb-4">
            Understand. Execute. Measure. Refine.
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            Every engagement is structured around hands-on sales execution—not an employee training program or theoretical playbook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-3xl border border-navy-lighter bg-navy/40 p-7 flex flex-col justify-between hover:border-purple/30 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-purple/10 text-purple flex items-center justify-center">
                      <Icon size={21} />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-purple/30">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy-deep mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
