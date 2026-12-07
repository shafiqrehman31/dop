import React from 'react';
import { ClipboardCheck, Scale, Banknote, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenQuiz: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenQuiz }) => {
  const steps = [
    {
      num: '1',
      icon: ClipboardCheck,
      title: 'Check – 4 quick questions',
      description:
        'Tell us when your tenancy started, whether you received a protection certificate within 30 days, and if you still live there. Takes under 60 seconds.',
      meta: '60-second confidential check',
    },
    {
      num: '2',
      icon: Scale,
      title: 'We build your claim and deal with the landlord',
      description:
        'Our specialists audit DPS, TDS, and MyDeposits records and handle every letter and negotiation—you never need to speak to your landlord.',
      meta: 'Formal scheme searches included',
    },
    {
      num: '3',
      icon: Banknote,
      title: 'Get paid – compensation sent to your bank',
      description:
        'Most claims settle out of court within weeks. Once your 1x–3x statutory compensation is secured, funds are transferred straight to your UK bank account.',
      meta: 'Direct UK bank transfer',
    },
  ];

  return (
    <section id="how-it-works" className="py-18 sm:py-20 bg-slate-950 text-slate-100 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p className="text-xs font-semibold text-blue-400 tracking-wider uppercase">
            Simple 3-Step Process
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight text-balance">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            From your initial 60-second check to receiving compensation, we manage the entire legal process with zero upfront fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="rounded-2xl bg-slate-900/90 p-6 sm:p-7 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black font-numeric text-blue-500">
                      0{s.num}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 font-medium">
                  {s.meta}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenQuiz}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>Start Step 1: Check My Claim</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
