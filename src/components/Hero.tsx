import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { CmsContent } from '../types';
import heroBackdropImg from '../assets/images/hero_london_residential_backdrop_1790957970822.jpg';

interface HeroProps {
  cms: CmsContent;
  onStartQuiz: (initialDeposit?: number) => void;
  onScrollTo: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ cms, onStartQuiz, onScrollTo }) => {
  const [depositInput, setDepositInput] = useState<string>('1200');
  const numericDeposit = Math.max(0, Number(depositInput) || 0);
  const maxClaim = numericDeposit * 3;

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-12 pb-20 lg:pt-16 lg:pb-24">
      {/* Real High-Resolution British Residential Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={heroBackdropImg}
          alt="UK residential rental homes at dusk"
          className="w-full h-full object-cover object-center filter brightness-[0.80] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Exact Brief Headline, Subheadline & Trust Line */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold tracking-wide uppercase text-blue-400">
              {cms.heroBadge} · Housing Act 2004
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white font-display leading-[1.08] text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              {cms.heroHeadline}
            </h1>

            <p className="text-base sm:text-xl text-slate-100 leading-relaxed max-w-2xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              {cms.heroSubtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No win, no fee — zero upfront costs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Moved out or got deposit back? Claim up to 6 years</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Checks DPS, TDS & MyDeposits records</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% confidential 60-second check</span>
              </div>
            </div>

            {/* Clean Unboxed Trust Line (Brief Item 2) */}
            <div className="pt-4 border-t border-slate-800/90 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-slate-200">
              <span className="text-emerald-400">{cms.stats.clientRating}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{cms.sraNumber}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{cms.tenantsHelped}</span>
            </div>
          </div>

          {/* Right Column: Direct Hero Calculator Card (Brief Item 2) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/95 shadow-2xl backdrop-blur-md p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5 border-b border-slate-800 pb-4">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
                  Instant Claim Calculator
                </h2>
                <p className="text-xs text-slate-400">
                  Enter the tenancy deposit you paid to see your maximum statutory claim.
                </p>
              </div>

              {/* Your deposit £[ ] */}
              <div className="space-y-3">
                <label
                  htmlFor="hero-deposit-input"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Your deposit
                </label>
                <div className="relative flex items-center bg-slate-950 border border-slate-700 focus-within:border-blue-500 rounded-xl px-4 py-3 transition-colors">
                  <span className="text-2xl font-bold text-slate-400 font-numeric mr-2">£</span>
                  <input
                    id="hero-deposit-input"
                    type="number"
                    inputMode="numeric"
                    min={100}
                    max={25000}
                    step={50}
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value)}
                    placeholder="1200"
                    className="w-full bg-transparent text-2xl sm:text-3xl font-extrabold text-white font-numeric tabular-nums focus:outline-none"
                  />
                </div>

                {/* Quick preset amounts */}
                <div className="flex flex-wrap gap-2">
                  {[800, 1200, 1500, 2000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDepositInput(String(preset))}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer font-numeric tabular-nums ${
                        numericDeposit === preset
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      £{preset.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* "You could claim up to £[3x]" */}
              <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-5 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Estimated Compensation (Up to 3x)
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-numeric tabular-nums tracking-tight">
                  You could claim up to £{maxClaim.toLocaleString()}
                </div>
                <p className="text-xs text-slate-400">
                  Based on 1–3x deposit per breach under Section 214 of the Housing Act 2004.
                </p>
              </div>

              {/* Button: Check My Claim → */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onStartQuiz(numericDeposit || 1200)}
                  className="w-full min-h-[48px] py-3.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base rounded-xl shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>{cms.ctaText || 'Check My Claim'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-blue-400" />
                    <span>Free 60-second check</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onScrollTo('calculator')}
                    className="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  >
                    Detailed Calculator ↓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
