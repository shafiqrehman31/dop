import React from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CmsContent } from '../types';

interface FeeSectionProps {
  cms: CmsContent;
  onOpenQuiz: () => void;
}

export const FeeSection: React.FC<FeeSectionProps> = ({ cms, onOpenQuiz }) => {
  const keepPct = Math.min(95, Math.max(50, Number(cms.clientKeepPercentage) || 75));
  const successFeePct = 100 - keepPct;
  const exampleDeposit = 1200;
  const exampleClaim = exampleDeposit * 3;
  const exampleKeepAmount = Math.round((exampleClaim * keepPct) / 100);

  return (
    <section id="fees" className="py-18 sm:py-20 bg-slate-900 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Clear Fee Guarantee */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Clear Fee Structure · Zero Financial Risk
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight text-balance">
              No Win, No Fee. You Keep At Least {keepPct}%.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We operate on a strict Conditional Fee Agreement so every tenant can enforce their rights without financial risk. You never pay a penny upfront, and there is zero separate insurance policy fee to purchase.
            </p>

            <div className="space-y-3 pt-2 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">No upfront costs · No hidden fees</span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Scheme searches, legal notices, and case review cost £0 to start.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">If you lose, you pay £0</span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    If your claim is unsuccessful (provided you give honest instructions), there is nothing to pay.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Transparent {successFeePct}% max success fee on win only</span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Deducted only from recovered compensation after your payout is won. No extra ATE insurance premium billed upfront.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Example Breakdown */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">
                    Real Example Calculation
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    How much compensation stays in your pocket
                  </p>
                </div>
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 text-center space-y-1">
                  <div className="text-xs text-slate-400">Your Deposit</div>
                  <div className="text-2xl font-black text-white font-numeric tabular-nums">
                    £{exampleDeposit.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 text-center space-y-1">
                  <div className="text-xs text-slate-400">Up To 3x Claim</div>
                  <div className="text-2xl font-black text-blue-400 font-numeric tabular-nums">
                    £{exampleClaim.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-4 text-center space-y-1">
                  <div className="text-xs font-semibold text-emerald-300">You Keep ({keepPct}%)</div>
                  <div className="text-2xl font-black text-emerald-400 font-numeric tabular-nums">
                    £{exampleKeepAmount.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 text-xs sm:text-sm text-slate-300 text-center font-medium">
                Example: £{exampleDeposit.toLocaleString()} deposit → up to £{exampleClaim.toLocaleString()} claim → you keep £{exampleKeepAmount.toLocaleString()}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-slate-400">
                  No upfront costs · No hidden fees
                </span>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  <span>Check My Claim Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
