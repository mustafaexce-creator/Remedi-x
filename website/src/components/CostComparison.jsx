import { useState, useMemo } from 'react';
import { Calculator, DollarSign, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const W2_COSTS = [
  'Base salary',
  'Sales commissions',
  'Employer payroll taxes',
  'Health insurance',
  'Retirement contributions',
  'Other employer benefits',
  'Recruiting and hiring expenses',
  'Sales technology and equipment',
  'Onboarding',
  'Training and ramp time',
  'Leadership and management resources',
];

const REPLACEMENT_COSTS = [
  'Additional recruitment expenses',
  'Leadership time spent interviewing replacements',
  'Vacant territory or account coverage',
  'Onboarding a replacement',
  'Ramp time before reaching expected productivity',
  'Possible pipeline disruption',
  'Potential delays in opportunities already in progress',
  'Customer or prospect relationship transitions',
];

const CONTRACT_BENEFITS = [
  'Flexible selling capacity',
  'Reduced permanent hiring commitments',
  'Less recruitment administration',
  'Defined engagement periods',
  'Ability to test new markets before expanding headcount',
  'Clear scope and accountability',
  'Ability to adjust capacity as business needs change',
  'Potentially lower fixed overhead',
  'Reduced exposure to repeated permanent hiring cycles',
];

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function CostComparison() {
  const [inputs, setInputs] = useState({
    baseSalary: 85000,
    onTargetCommission: 65000,
    benefitsAnnual: 14000,
    payrollTaxRate: 10,
    recruitingCost: 12000,
    onboardingCost: 6000,
    rampMonths: 3,
    replacementCost: 18000,
    includeReplacement: false,
    hypotheticalContractTotal: 60000,
    durationMonths: 12,
  });

  const handleNumberChange = (field) => (e) => {
    const val = Math.max(0, Number(e.target.value) || 0);
    setInputs((prev) => ({ ...prev, [field]: val }));
  };

  const estimates = useMemo(() => {
    const months = Math.max(1, inputs.durationMonths);
    const yearFraction = months / 12;

    const proratedBase = inputs.baseSalary * yearFraction;
    const proratedCommission = inputs.onTargetCommission * yearFraction;
    const payrollTaxes = (proratedBase + proratedCommission) * (inputs.payrollTaxRate / 100);
    const proratedBenefits = inputs.benefitsAnnual * yearFraction;
    const fixedHiringAndOnboarding = inputs.recruitingCost + inputs.onboardingCost;

    const w2DirectTotal =
      proratedBase +
      proratedCommission +
      payrollTaxes +
      proratedBenefits +
      fixedHiringAndOnboarding;

    const rampMonthsApplied = Math.min(inputs.rampMonths, months);
    const rampFixedSpend =
      (inputs.baseSalary / 12) * rampMonthsApplied * (1 + inputs.payrollTaxRate / 100) +
      (inputs.benefitsAnnual / 12) * rampMonthsApplied;

    const w2WithReplacementTotal =
      w2DirectTotal + (inputs.includeReplacement ? inputs.replacementCost : 0);

    const contractTotal = inputs.hypotheticalContractTotal;

    return {
      proratedBase,
      proratedCommission,
      payrollTaxes,
      proratedBenefits,
      fixedHiringAndOnboarding,
      rampMonthsApplied,
      rampFixedSpend,
      w2DirectTotal,
      w2WithReplacementTotal,
      contractTotal,
      difference: w2WithReplacementTotal - contractTotal,
    };
  }, [inputs]);

  return (
    <section id="calculator" className="py-24 bg-navy border-y border-navy-lighter/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple mb-3">
            W-2 AE vs. Contract Sales
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep leading-tight mb-4">
            Sales Without the Management Headache.
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            Hiring an Account Executive costs more than salary and commission. Businesses also take on recruiting, onboarding, benefits, payroll administration, ramp time, and the possibility of having to replace an unsuccessful hire. Contract sales can provide an alternative for companies that need additional selling capacity without immediately committing to another permanent employee.
          </p>
        </div>

        {/* 3-Column Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {/* W-2 Costs */}
          <div className="bg-white rounded-3xl p-7 border border-navy-lighter shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-navy-deep/5 text-navy-deep flex items-center justify-center">
                <DollarSign size={20} />
              </div>
              <h3 className="font-heading text-lg font-bold text-navy-deep">
                Costs of a W-2 Account Executive
              </h3>
            </div>
            <ul className="space-y-2.5">
              {W2_COSTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy-deep/40 shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Replacement Costs */}
          <div className="bg-white rounded-3xl p-7 border border-navy-lighter shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                  <AlertTriangle size={20} />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-deep">
                  The Cost of Replacing an AE
                </h3>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                If an AE leaves or fails to meet expectations, the company may face another round of direct expenses alongside potential lost productivity:
              </p>
              <ul className="space-y-2.5">
                {REPLACEMENT_COSTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[11px] text-text-muted mt-5 pt-4 border-t border-navy-lighter">
              Measurable hiring and onboarding outlays are separate from potential lost productivity, which varies by deal size and territory.
            </p>
          </div>

          {/* Contract Sales Benefits */}
          <div className="bg-navy-deep text-white rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple/20 text-purple-light flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Contract Sales Advantages
                </h3>
              </div>
              <ul className="space-y-2.5">
                {CONTRACT_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 size={15} className="text-purple-light shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[11px] text-slate-400 mt-5 pt-4 border-t border-white/10">
              Contract sales reduces administrative and permanent hiring burden—it does not eliminate all management, product enablement, or oversight.
            </p>
          </div>
        </div>

        {/* Interactive Cost Calculator */}
        <div className="bg-white rounded-3xl border border-purple/20 shadow-lg shadow-navy-deep/5 p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-navy-lighter">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-purple/10 text-purple flex items-center justify-center shrink-0">
                <Calculator size={22} />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-deep">
                  Interactive W-2 vs. Contract AE Cost Estimator
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Model the full employer cost of a permanent W-2 hire alongside a hypothetical contract engagement budget.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Inputs */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-base" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  W-2 AE Annual Base Salary ($)
                </label>
                <input
                  id="calc-base"
                  type="number"
                  min="0"
                  step="5000"
                  value={inputs.baseSalary}
                  onChange={handleNumberChange('baseSalary')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-ote" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  W-2 AE Annual Variable Target ($)
                </label>
                <input
                  id="calc-ote"
                  type="number"
                  min="0"
                  step="5000"
                  value={inputs.onTargetCommission}
                  onChange={handleNumberChange('onTargetCommission')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-benefits" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Annual Employee Benefits ($)
                </label>
                <input
                  id="calc-benefits"
                  type="number"
                  min="0"
                  step="1000"
                  value={inputs.benefitsAnnual}
                  onChange={handleNumberChange('benefitsAnnual')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-payroll" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Employer Payroll Taxes &amp; Admin (%)
                </label>
                <input
                  id="calc-payroll"
                  type="number"
                  min="0"
                  max="40"
                  step="1"
                  value={inputs.payrollTaxRate}
                  onChange={handleNumberChange('payrollTaxRate')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-recruiting" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Recruiting &amp; Hiring Costs ($)
                </label>
                <input
                  id="calc-recruiting"
                  type="number"
                  min="0"
                  step="1000"
                  value={inputs.recruitingCost}
                  onChange={handleNumberChange('recruitingCost')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-onboarding" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Onboarding, Tech &amp; Equipment ($)
                </label>
                <input
                  id="calc-onboarding"
                  type="number"
                  min="0"
                  step="500"
                  value={inputs.onboardingCost}
                  onChange={handleNumberChange('onboardingCost')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-ramp" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Estimated W-2 Ramp Period (Months)
                </label>
                <input
                  id="calc-ramp"
                  type="number"
                  min="0"
                  max="12"
                  step="1"
                  value={inputs.rampMonths}
                  onChange={handleNumberChange('rampMonths')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div>
                <label htmlFor="calc-duration" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Evaluation Duration (Months)
                </label>
                <input
                  id="calc-duration"
                  type="number"
                  min="1"
                  max="36"
                  step="1"
                  value={inputs.durationMonths}
                  onChange={handleNumberChange('durationMonths')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="calc-contract-total" className="block text-xs font-semibold text-navy-deep mb-1.5">
                  Hypothetical Contract Engagement Budget for Comparison ($)
                </label>
                <input
                  id="calc-contract-total"
                  type="number"
                  min="0"
                  step="5000"
                  value={inputs.hypotheticalContractTotal}
                  onChange={handleNumberChange('hypotheticalContractTotal')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-navy-lighter bg-navy/40 text-sm text-navy-deep focus:outline-none focus:border-purple"
                />
                <p className="text-[11px] text-text-muted mt-1">
                  Placeholder comparison figure—actual engagement terms are discussed privately based on scope.
                </p>
              </div>

              <div className="sm:col-span-2 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-navy border border-navy-lighter">
                  <label className="flex items-center gap-2.5 text-xs font-semibold text-navy-deep cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inputs.includeReplacement}
                      onChange={(e) =>
                        setInputs((prev) => ({ ...prev, includeReplacement: e.target.checked }))
                      }
                      className="w-4 h-4 accent-purple rounded"
                    />
                    Include potential AE replacement hiring cycle cost
                  </label>
                  {inputs.includeReplacement && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-secondary">Est. Replacement ($):</span>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={inputs.replacementCost}
                        onChange={handleNumberChange('replacementCost')}
                        className="w-28 px-2.5 py-1.5 rounded-lg border border-navy-lighter bg-white text-xs text-navy-deep"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                {/* W-2 Estimate Card */}
                <div className="p-6 rounded-2xl bg-navy border border-navy-lighter">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      Estimated W-2 AE Cost ({inputs.durationMonths} mo)
                    </span>
                  </div>
                  <p className="font-heading text-3xl font-extrabold text-navy-deep mb-3">
                    {formatCurrency(estimates.w2WithReplacementTotal)}
                  </p>
                  <div className="space-y-1.5 text-xs text-text-secondary border-t border-navy-lighter pt-3">
                    <div className="flex justify-between">
                      <span>Prorated base + variable target</span>
                      <span className="font-medium text-navy-deep">
                        {formatCurrency(estimates.proratedBase + estimates.proratedCommission)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payroll taxes ({inputs.payrollTaxRate}%) + benefits</span>
                      <span className="font-medium text-navy-deep">
                        {formatCurrency(estimates.payrollTaxes + estimates.proratedBenefits)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Recruiting + onboarding</span>
                      <span className="font-medium text-navy-deep">
                        {formatCurrency(estimates.fixedHiringAndOnboarding)}
                      </span>
                    </div>
                    {inputs.includeReplacement && (
                      <div className="flex justify-between text-amber-700">
                        <span>Estimated replacement cycle</span>
                        <span className="font-semibold">
                          +{formatCurrency(inputs.replacementCost)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-text-muted pt-1">
                      <span>Fixed spend during {estimates.rampMonthsApplied}-mo ramp (included above)</span>
                      <span>{formatCurrency(estimates.rampFixedSpend)}</span>
                    </div>
                  </div>
                </div>

                {/* Contract Budget Card */}
                <div className="p-6 rounded-2xl bg-navy-deep text-white border border-purple/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-light">
                      Hypothetical Contract Budget ({inputs.durationMonths} mo)
                    </span>
                  </div>
                  <p className="font-heading text-3xl font-extrabold text-white mb-2">
                    {formatCurrency(estimates.contractTotal)}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Based on the comparison budget entered. Actual engagement structures are tailored privately during discovery.
                  </p>
                </div>
              </div>

              {/* Comparison Summary + Disclaimer */}
              <div className="p-4 rounded-2xl bg-purple/5 border border-purple/15 text-xs text-text-secondary leading-relaxed">
                <div className="flex items-start gap-2">
                  <Info size={16} className="text-purple shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-deep mb-1">
                      {estimates.difference >= 0
                        ? `Estimated ${formatCurrency(estimates.difference)} lower fixed/hiring exposure under these assumptions.`
                        : `Under these assumptions, a W-2 hire is estimated ${formatCurrency(Math.abs(estimates.difference))} lower.`}
                    </p>
                    <p>
                      All figures are illustrative estimates based on your inputs—not guarantees. Contract sales is not automatically cheaper in every scenario, especially over long multi-year tenures.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
