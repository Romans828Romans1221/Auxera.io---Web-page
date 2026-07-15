import React, { useState, useMemo } from "react";
import { DollarSign, ShieldCheck, ShieldAlert, Percent, HelpCircle } from "lucide-react";
import { BcaParameters } from "../types";

export default function BcaCalculator() {
  const [params, setParams] = useState<BcaParameters>({
    projectCost: 280000,
    annualAvoidedDamage: 38000,
    projectLifeYears: 30,
    discountRate: 0.07, // 7% standard
  });

  // Calculate Benefit-Cost Ratio (BCR) dynamically
  const calculations = useMemo(() => {
    const r = params.discountRate;
    const n = params.projectLifeYears;
    const annualAvoided = params.annualAvoidedDamage;
    const cost = params.projectCost;

    // Standard present value of annuity factor: [1 - (1 + r)^-n] / r
    let pvFactor = n;
    if (r > 0) {
      pvFactor = (1 - Math.pow(1 + r, -n)) / r;
    }

    const netPresentValueBenefits = annualAvoided * pvFactor;
    const bcr = cost > 0 ? netPresentValueBenefits / cost : 0;

    return {
      npvBenefits: Math.round(netPresentValueBenefits),
      bcr: parseFloat(bcr.toFixed(2)),
      isEligible: bcr >= 1.0,
    };
  }, [params]);

  // Format currencies
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section className="bg-slate-50 py-16 px-6 border-t border-slate-200" id="bca-calculator">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest">
            03 · Grant Intelligence
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink mt-2">
            FEMA-Compliant BCA Calculator
          </h2>
          <p className="mt-4 text-slate-600">
            FEMA doesn&apos;t fund engineering reports. It funds cost-effective projects. Estimate your Benefit-Cost Ratio (BCR) in seconds based on current OMB guidelines.
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs Column (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="font-heading font-extrabold text-xl text-ink pb-4 border-b border-slate-100">
              Analysis Parameters
            </h3>

            {/* Parameter 1: Capital Cost */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-heading font-bold text-sm text-slate-700 flex items-center gap-1.5">
                  Project Capital Cost
                  <HelpCircle size={14} className="text-slate-400" title="All capital costs including construction, engineering, permitting, and management." />
                </label>
                <span className="font-mono text-sm font-extrabold text-brand">
                  {formatCurrency(params.projectCost)}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="1500000"
                step="10000"
                value={params.projectCost}
                onChange={(e) => setParams((p) => ({ ...p, projectCost: Number(e.target.value) }))}
                className="w-full accent-brand h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>$50k</span>
                <span>$750k</span>
                <span>$1.5M</span>
              </div>
            </div>

            {/* Parameter 2: Annual Avoided Damage */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-heading font-bold text-sm text-slate-700 flex items-center gap-1.5">
                  Expected Annual Avoided Damages
                  <HelpCircle size={14} className="text-slate-400" title="Expected average annual economic savings on repairs, displacement, life safety, and lost utilities." />
                </label>
                <span className="font-mono text-sm font-extrabold text-brand">
                  {formatCurrency(params.annualAvoidedDamage)}
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="150000"
                step="2500"
                value={params.annualAvoidedDamage}
                onChange={(e) => setParams((p) => ({ ...p, annualAvoidedDamage: Number(e.target.value) }))}
                className="w-full accent-brand h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>$5k / yr</span>
                <span>$75k / yr</span>
                <span>$150k / yr</span>
              </div>
            </div>

            {/* Grid for parameters 3 & 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Parameter 3: Useful Life */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-slate-700 block">
                  Useful Life (Years)
                </label>
                <select
                  value={params.projectLifeYears}
                  onChange={(e) => setParams((p) => ({ ...p, projectLifeYears: Number(e.target.value) }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 font-sans text-sm focus:border-brand focus:ring-1 focus:ring-brand outline-none"
                >
                  <option value={15}>15 Years (Culvert, Small Upgrades)</option>
                  <option value={30}>30 Years (Residential Elevation / Standard)</option>
                  <option value={50}>50 Years (Levee, Large Infrastructure)</option>
                  <option value={100}>100 Years (Pumping Station / Massive Drainage)</option>
                </select>
              </div>

              {/* Parameter 4: Discount Rate */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-slate-700 block">
                  Discount Rate (OMB Circular A-94)
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, discountRate: 0.07 }))}
                    className={`flex-1 py-2 px-3 text-xs font-heading font-bold rounded-lg border cursor-pointer transition-colors ${
                      params.discountRate === 0.07
                        ? "bg-brand text-white border-brand"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    7% OMB Default
                  </button>
                  <button
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, discountRate: 0.03 }))}
                    className={`flex-1 py-2 px-3 text-xs font-heading font-bold rounded-lg border cursor-pointer transition-colors ${
                      params.discountRate === 0.03
                        ? "bg-brand text-white border-brand"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    3% FEMA Lower
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Outputs Column (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
            {/* Header tab mock bar */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3.5 flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2" />
              <span className="font-mono text-[11px] text-slate-400">auxera / bcr-summary</span>
            </div>

            {/* Calculations metrics area */}
            <div className="p-6 md:p-8 space-y-6 flex-1 flex flex-col justify-center">
              <div className="text-center space-y-2">
                <span className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-widest block">
                  Calculated Benefit-Cost Ratio
                </span>
                <span className={`font-heading font-extrabold text-6xl block transition-colors duration-300 ${calculations.isEligible ? "text-accent-green" : "text-amber-500"}`}>
                  {calculations.bcr}
                </span>

                <div className="inline-block mt-2">
                  {calculations.isEligible ? (
                    <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 font-heading font-bold text-xs py-1.5 px-3 rounded-full shadow-sm">
                      <ShieldCheck size={14} />
                      Project Eligible (BCR ≥ 1.0)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 border border-amber-200 font-heading font-bold text-xs py-1.5 px-3 rounded-full shadow-sm animate-pulse">
                      <ShieldAlert size={14} />
                      Needs Mitigation Optimization
                    </span>
                  )}
                </div>
              </div>

              {/* Economic Breakdown Table */}
              <div className="border-t border-slate-100 pt-6 space-y-3.5">
                <div className="flex justify-between items-center text-sm font-sans">
                  <span className="text-slate-500 font-medium">Initial Investment:</span>
                  <span className="font-mono font-bold text-slate-800">{formatCurrency(params.projectCost)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-sans">
                  <span className="text-slate-500 font-medium">Expected Annual Benefit:</span>
                  <span className="font-mono font-bold text-slate-800">{formatCurrency(params.annualAvoidedDamage)}/yr</span>
                </div>
                <div className="flex justify-between items-center text-sm font-sans">
                  <span className="text-slate-500 font-medium">PV Benefits (NPV):</span>
                  <span className="font-mono font-bold text-brand">{formatCurrency(calculations.npvBenefits)}</span>
                </div>
              </div>
            </div>

            {/* Action/Tip banner */}
            <div className={`p-4 border-t text-xs font-sans leading-relaxed text-center ${calculations.isEligible ? "bg-green-50/40 border-green-100 text-green-800" : "bg-amber-50/40 border-amber-100 text-amber-800"}`}>
              {calculations.isEligible
                ? "FEMA grants can be approved under HMA programs (HMGP, BRIC, FMA) with a BCR over 1.0. Auxera can now draft the Grant Narrative automatically."
                : "Tip: Elevating structures further or bundling adjacent properties can increase cumulative benefits, boosting your BCR above the 1.0 threshold."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
