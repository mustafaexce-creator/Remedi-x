import { useState, useMemo } from 'react';
import { AlertTriangle, Target, RotateCcw, Pencil, Check } from 'lucide-react';

const W2_COSTS = [
  'Base salary and commissions',
  'Employer payroll taxes',
  'Health insurance and employee benefits',
  'Recruiting and hiring expenses',
  'Sales technology and equipment',
  'Onboarding and ramp time',
  'Training and management resources',
];

const REPLACEMENT_COSTS = [
  'Additional recruiting expenses',
  'Leadership time spent interviewing',
  'Vacant territory or account coverage',
  'Replacement onboarding and ramp time',
  'Potential pipeline disruption',
  'Delays in active sales opportunities',
  'Customer and prospect relationship transitions',
];

const CONTRACT_BENEFITS = [
  'Flexible selling capacity',
  'Defined scope and responsibilities',
  'No permanent hiring commitment',
  'Less recruitment administration',
  'Ability to test new products and markets',
  'Clear performance tracking and reporting',
  'Capacity that adjusts to business needs',
];

const MIN_EVAL_MONTHS = 1;

const ROLE_DEFAULTS = {
  AE: {
    baseSalary: 85000,
    variableComp: 65000,
    benefits: 14000,
    payrollTaxPct: 10,
    recruitingCost: 12000,
    onboardingCost: 6000,
    rampMonths: 3,
    evalMonths: 12,
    contractBudget: '',
    includeReplacement: false,
  },
  SDR: {
    baseSalary: 55000,
    variableComp: 20000,
    benefits: 14000,
    payrollTaxPct: 10,
    recruitingCost: 8000,
    onboardingCost: 4000,
    rampMonths: 2,
    evalMonths: 12,
    contractBudget: '',
    includeReplacement: false,
  },
};

function sanitizeNonNegative(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

function sanitizeEvalMonths(value) {
  if (value === '' || value === null || value === undefined) return MIN_EVAL_MONTHS;
  const num = Number(value);
  if (!Number.isFinite(num) || num < MIN_EVAL_MONTHS) return MIN_EVAL_MONTHS;
  return num;
}

function parseValidBudget(rawValue) {
  if (rawValue === null || rawValue === undefined) return null;
  const trimmed = String(rawValue).trim();
  if (trimmed === '') return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return null;
  return num;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatMonthsLabel(months) {
  const rounded = Math.round(months * 100) / 100;
  return `${rounded} ${rounded === 1 ? 'MONTH' : 'MONTHS'}`;
}

function formatRampPhrase(months) {
  const rounded = Math.round(months * 100) / 100;
  return `${rounded}-month ramp`;
}

export default function CostComparison() {
  const [isEditingContractCard, setIsEditingContractCard] = useState(false);
  const [activeRole, setActiveRole] = useState('AE');
  const [stateByRole, setStateByRole] = useState(() => ({
    AE: { ...ROLE_DEFAULTS.AE },
    SDR: { ...ROLE_DEFAULTS.SDR },
  }));

  const currentInputs = stateByRole[activeRole];

  const updateField = (field, rawValue) => {
    setStateByRole((prev) => ({
      ...prev,
      [activeRole]: {
        ...prev[activeRole],
        [field]: rawValue,
      },
    }));
  };

  const handleNumberInput = (field) => (e) => {
    const val = e.target.value;
    if (val === '') {
      updateField(field, '');
      return;
    }
    const num = Number(val);
    if (!Number.isFinite(num)) {
      if (field === 'contractBudget') updateField(field, val);
      return;
    }
    if (field === 'contractBudget') {
      updateField(field, val);
      return;
    }
    if (field === 'evalMonths') {
      updateField(field, num < MIN_EVAL_MONTHS ? MIN_EVAL_MONTHS : num);
      return;
    }
    const clamped = Math.max(0, field === 'payrollTaxPct' ? Math.min(100, num) : num);
    updateField(field, clamped);
  };

  const handleNumberBlur = (field) => () => {
    const val = currentInputs[field];
    if (field === 'contractBudget') {
      if (parseValidBudget(val) === null && String(val).trim() !== '') {
        updateField(field, '');
      }
      return;
    }
    if (field === 'evalMonths') {
      updateField(field, sanitizeEvalMonths(val));
      return;
    }
    if (val === '') {
      updateField(field, 0);
    }
  };

  const handleResetRole = () => {
    setStateByRole((prev) => ({
      ...prev,
      [activeRole]: { ...ROLE_DEFAULTS[activeRole] },
    }));
  };

  const estimates = useMemo(() => {
    const annualBase = sanitizeNonNegative(currentInputs.baseSalary);
    const annualVariable = sanitizeNonNegative(currentInputs.variableComp);
    const annualBenefits = sanitizeNonNegative(currentInputs.benefits);
    const taxRate = Math.min(100, sanitizeNonNegative(currentInputs.payrollTaxPct)) / 100;
    const recruiting = sanitizeNonNegative(currentInputs.recruitingCost);
    const onboarding = sanitizeNonNegative(currentInputs.onboardingCost);
    const rampMonths = sanitizeNonNegative(currentInputs.rampMonths);
    const evalMonths = sanitizeEvalMonths(currentInputs.evalMonths);

    const prorationFactor = evalMonths / 12;
    const proratedBase = annualBase * prorationFactor;
    const proratedVariable = annualVariable * prorationFactor;
    const proratedComp = proratedBase + proratedVariable;
    const proratedBenefits = annualBenefits * prorationFactor;
    const payrollTaxesAndAdmin = proratedComp * taxRate;
    const taxAndBenefitsTotal = payrollTaxesAndAdmin + proratedBenefits;
    const recruitingAndOnboarding = recruiting + onboarding;
    const replacementCost = currentInputs.includeReplacement ? recruitingAndOnboarding : 0;

    const effectiveRampMonths = Math.min(rampMonths, evalMonths);
    const rampFraction = effectiveRampMonths / 12;
    const fixedRampSpend = (annualBase * (1 + taxRate) + annualBenefits) * rampFraction;

    const totalW2Cost =
      proratedComp + taxAndBenefitsTotal + recruitingAndOnboarding + replacementCost;

    const validBudget = parseValidBudget(currentInputs.contractBudget);
    let costDifferenceText = 'Enter a contract budget to compare costs.';
    if (validBudget !== null) {
      const roundedW2 = Math.round(totalW2Cost);
      const roundedBudget = Math.round(validBudget);
      const diff = Math.abs(roundedW2 - roundedBudget);
      if (roundedBudget < roundedW2) {
        costDifferenceText = `${formatCurrency(diff)} difference — Lower estimated contract expenditure`;
      } else if (roundedBudget > roundedW2) {
        costDifferenceText = `${formatCurrency(diff)} difference — Higher estimated contract expenditure`;
      } else {
        costDifferenceText = `${formatCurrency(0)} difference — Equal estimated expenditure`;
      }
    }

    return {
      evalMonths,
      durationUpper: formatMonthsLabel(evalMonths),
      effectiveRampMonths,
      rampPhrase: formatRampPhrase(effectiveRampMonths),
      proratedComp,
      taxAndBenefitsTotal,
      recruitingAndOnboarding,
      replacementCost,
      fixedRampSpend,
      totalW2Cost,
      validBudget,
      costDifferenceText,
    };
  }, [currentInputs]);

  return (
    <section id="calculator" className="py-20 lg:py-24 bg-[#F8FAFC] border-y border-navy-lighter/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
            W-2 AE VS. CONTRACT SALES
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
            Expand Sales Capacity Without Expanding Permanent Headcount.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Hiring a permanent Account Executive involves more than salary and commission. Fractional and contract sales offer another way to develop new business, enter new markets or add selling capacity without committing to a permanent hire.
          </p>
        </div>

        {/* 3-Column Breakdown */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* W-2 Costs */}
          <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center text-[#334155] font-semibold text-base">
              $
            </div>
            <h3 className="mt-5 font-heading text-lg font-bold text-[#0F172A]">
              Costs of a W-2 Account Executive
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#475569] leading-relaxed">
              {W2_COSTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8] shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Replacement Costs */}
          <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] flex items-center justify-center text-[#D97706]">
                <AlertTriangle size={17} />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-[#0F172A]">
                The Cost of Replacing an AE
              </h3>
              <p className="mt-2.5 text-[14px] text-[#475569] leading-relaxed">
                When an employee leaves or needs to be replaced, businesses may face additional costs and disruption.
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#475569] leading-relaxed">
                {REPLACEMENT_COSTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contract Sales Benefits */}
          <div className="bg-[#0F1322] text-white rounded-2xl border border-[#1E263B] p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#1E1B3A] border border-[#3B2667] flex items-center justify-center text-[#A855F7]">
                <Target size={17} />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">
                Contract Sales Advantages
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#CBD5E1] leading-relaxed">
                {CONTRACT_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-6 mb-16 text-[13.5px] text-[#64748B] max-w-4xl">
          Contract sales helps you add selling capacity without a permanent hire. Successful engagements require product support, collaboration and clear expectations.
        </p>

        {/* Interactive Cost Estimator */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B3DFF]">
              COST ESTIMATOR
            </p>
            <h3 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Interactive W-2 vs. Contract Sales Cost Estimator
            </h3>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              Compare the estimated cost of a permanent sales hire with your own hypothetical contract sales budget.
            </p>
          </div>

          <div className="mt-10 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 lg:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            {/* Role Selector Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1" role="tablist" aria-label="Select sales role">
                <button
                  type="button"
                  onClick={() => setActiveRole('AE')}
                  aria-pressed={activeRole === 'AE'}
                  className={`text-left rounded-xl px-4 py-3 transition cursor-pointer ${
                    activeRole === 'AE'
                      ? 'border-2 border-[#7C3AED] bg-[#F5F0FF]'
                      : 'border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0F172A]">Account Executive (AE)</span>
                    {activeRole === 'AE' && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#7C3AED] text-white">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">Full-cycle sales &amp; closing</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveRole('SDR')}
                  aria-pressed={activeRole === 'SDR'}
                  className={`text-left rounded-xl px-4 py-3 transition cursor-pointer ${
                    activeRole === 'SDR'
                      ? 'border-2 border-[#7C3AED] bg-[#F5F0FF]'
                      : 'border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0F172A]">
                      Sales Development Representative (SDR)
                    </span>
                    {activeRole === 'SDR' && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#7C3AED] text-white">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">Prospecting &amp; pipeline generation</p>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetRole}
                className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#334155] transition cursor-pointer"
              >
                <RotateCcw size={14} className="text-[#64748B]" />
                Reset Role Defaults
              </button>
            </div>

            {/* Two-Column Inputs & Results */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Inputs + Cost Difference & Disclaimer */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="calc-base" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Annual Base Salary ($)
                    </label>
                    <input
                      id="calc-base"
                      type="number"
                      min="0"
                      step="500"
                      value={currentInputs.baseSalary}
                      onChange={handleNumberInput('baseSalary')}
                      onBlur={handleNumberBlur('baseSalary')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-ote" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Annual Variable Compensation at Target ($)
                    </label>
                    <input
                      id="calc-ote"
                      type="number"
                      min="0"
                      step="500"
                      value={currentInputs.variableComp}
                      onChange={handleNumberInput('variableComp')}
                      onBlur={handleNumberBlur('variableComp')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-benefits" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Annual Employee Benefits ($)
                    </label>
                    <input
                      id="calc-benefits"
                      type="number"
                      min="0"
                      step="250"
                      value={currentInputs.benefits}
                      onChange={handleNumberInput('benefits')}
                      onBlur={handleNumberBlur('benefits')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-payroll" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Employer Payroll Taxes &amp; Administration (%)
                    </label>
                    <input
                      id="calc-payroll"
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={currentInputs.payrollTaxPct}
                      onChange={handleNumberInput('payrollTaxPct')}
                      onBlur={handleNumberBlur('payrollTaxPct')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-recruiting" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Recruiting &amp; Hiring Costs ($)
                    </label>
                    <input
                      id="calc-recruiting"
                      type="number"
                      min="0"
                      step="500"
                      value={currentInputs.recruitingCost}
                      onChange={handleNumberInput('recruitingCost')}
                      onBlur={handleNumberBlur('recruitingCost')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-onboarding" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Onboarding, Technology &amp; Equipment ($)
                    </label>
                    <input
                      id="calc-onboarding"
                      type="number"
                      min="0"
                      step="500"
                      value={currentInputs.onboardingCost}
                      onChange={handleNumberInput('onboardingCost')}
                      onBlur={handleNumberBlur('onboardingCost')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-ramp" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Estimated Ramp Period (Months)
                    </label>
                    <input
                      id="calc-ramp"
                      type="number"
                      min="0"
                      max="36"
                      step="0.5"
                      value={currentInputs.rampMonths}
                      onChange={handleNumberInput('rampMonths')}
                      onBlur={handleNumberBlur('rampMonths')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-duration" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Evaluation Duration (Months)
                    </label>
                    <input
                      id="calc-duration"
                      type="number"
                      min="1"
                      max="60"
                      step="1"
                      value={currentInputs.evalMonths}
                      onChange={handleNumberInput('evalMonths')}
                      onBlur={handleNumberBlur('evalMonths')}
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
                    />
                  </div>
                </div>

                  {/* Replacement Cost Checkbox */}
                  <div className="pt-1">
                    <label htmlFor="checkbox-replacement" className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        id="checkbox-replacement"
                        type="checkbox"
                        checked={currentInputs.includeReplacement}
                        onChange={(e) => updateField('includeReplacement', e.target.checked)}
                        className="w-4 h-4 rounded border-[#CBD5E1] accent-[#7C3AED]"
                      />
                      <span className="text-sm font-medium text-[#1E293B]">
                        Include additional replacement hiring costs
                      </span>
                    </label>
                  </div>
                </div>

                {/* Estimated Cost Difference & Disclaimer Card */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#7C3AED] shrink-0 mt-1.5" />
                    <div className="text-xs sm:text-[13px] leading-relaxed">
                      <span className="font-semibold text-[#0F172A]">Estimated Cost Difference: </span>
                      <span className="text-[#475569]">{estimates.costDifferenceText}</span>
                    </div>
                  </div>
                  <p className="pt-2.5 border-t border-[#E2E8F0] text-xs text-[#64748B] leading-relaxed">
                    All figures are illustrative estimates based on your inputs. Sales capacity, responsibilities, compensation and performance may differ between permanent and contract engagements.
                  </p>
                </div>
              </div>

              {/* Right Column: Results */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                {/* W-2 Summary Card */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#7C3AED]">
                    ESTIMATED W-2 {activeRole} COST ({estimates.durationUpper})
                  </p>
                  <p className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    {formatCurrency(estimates.totalW2Cost)}
                  </p>
                  <dl className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2.5 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#475569]">Prorated base salary and variable compensation</dt>
                      <dd className="font-semibold text-[#0F172A] tabular-nums">
                        {formatCurrency(estimates.proratedComp)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#475569]">Payroll taxes and employee benefits</dt>
                      <dd className="font-semibold text-[#0F172A] tabular-nums">
                        {formatCurrency(estimates.taxAndBenefitsTotal)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#475569]">Recruiting and onboarding</dt>
                      <dd className="font-semibold text-[#0F172A] tabular-nums">
                        {formatCurrency(estimates.recruitingAndOnboarding)}
                      </dd>
                    </div>
                    {currentInputs.includeReplacement && (
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-[#475569]">Additional replacement hiring costs</dt>
                        <dd className="font-semibold text-[#0F172A] tabular-nums">
                          {formatCurrency(estimates.replacementCost)}
                        </dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-dashed border-[#CBD5E1]">
                      <dt className="text-[#64748B]">
                        Estimated fixed expenditure during {estimates.rampPhrase} (already included in the total)
                      </dt>
                      <dd className="font-semibold text-[#334155] tabular-nums shrink-0">
                        {formatCurrency(estimates.fixedRampSpend)}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Dark Navy Contract Budget Card — Directly Editable */}
                <div
                  onClick={() => {
                    if (!isEditingContractCard) setIsEditingContractCard(true);
                  }}
                  role="button"
                  tabIndex={isEditingContractCard ? -1 : 0}
                  onKeyDown={(e) => {
                    if (!isEditingContractCard && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setIsEditingContractCard(true);
                    }
                  }}
                  className={`rounded-2xl bg-[#0F1322] p-6 text-white transition cursor-pointer ${
                    isEditingContractCard
                      ? 'border-2 border-[#7C3AED] shadow-[0_0_0_4px_rgba(124,58,237,0.18)]'
                      : 'border border-[#1E263B] hover:border-[#7C3AED]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#C4B5FD]">
                      HYPOTHETICAL CONTRACT {activeRole} BUDGET ({estimates.durationUpper})
                    </p>
                    {!isEditingContractCard && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A855F7] bg-[#23193B] border border-[#3B2667] rounded-full px-2.5 py-0.5 shrink-0">
                        <Pencil size={11} />
                        {estimates.validBudget !== null ? 'Edit' : 'Enter'}
                      </span>
                    )}
                  </div>

                  {isEditingContractCard ? (
                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#161D30] border border-[#3B2667] focus-within:border-[#8B3DFF] focus-within:ring-2 focus-within:ring-[#8B3DFF]/30 px-3.5 py-2.5">
                      <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#A855F7] select-none">
                        $
                      </span>
                      <input
                        id="calc-contract-card-input"
                        type="number"
                        min="0"
                        step="1000"
                        autoFocus
                        placeholder="Enter budget"
                        value={currentInputs.contractBudget}
                        onChange={handleNumberInput('contractBudget')}
                        onBlur={() => {
                          handleNumberBlur('contractBudget')();
                          setIsEditingContractCard(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === 'Escape') {
                            e.preventDefault();
                            handleNumberBlur('contractBudget')();
                            setIsEditingContractCard(false);
                          }
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-transparent font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-white placeholder:text-slate-500 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNumberBlur('contractBudget')();
                          setIsEditingContractCard(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] px-3 py-1.5 text-xs font-semibold text-white transition shrink-0 cursor-pointer"
                      >
                        <Check size={13} />
                        Done
                      </button>
                    </div>
                  ) : (
                    <p className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      {estimates.validBudget !== null
                        ? formatCurrency(estimates.validBudget)
                        : 'Budget not entered'}
                    </p>
                  )}

                  <p className="mt-2.5 text-xs text-[#94A3B8] leading-relaxed">
                    {isEditingContractCard
                      ? 'Enter a hypothetical total budget for this period (not a Remedi-X quote).'
                      : 'Actual pricing is determined during discovery. Not a Remedi-X quote.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
