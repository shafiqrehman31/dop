import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, KeyRound, Home, UserCheck } from 'lucide-react';

interface StillClaimSectionProps {
  onOpenQuiz: () => void;
}

export const StillClaimSection: React.FC<StillClaimSectionProps> = ({ onOpenQuiz }) => {
  const scenarios = [
    {
      icon: Home,
      title: "You've moved out (up to 6 years back)",
      description:
        'Under the Limitation Act 1980, former tenants can claim for any unprotected or late-protected deposit paid within the last 6 years.',
    },
    {
      icon: KeyRound,
      title: 'You got your deposit back',
      description:
        'Even if your landlord refunded 100% of your original deposit at the end of your tenancy, the statutory 1x–3x breach penalty still applies.',
    },
    {
      icon: ShieldCheck,
      title: "You're still renting – your landlord won't know unless you go ahead",
      description:
        'Running our 60-second check and verifying scheme records is completely confidential. Nothing is sent to your landlord without your instruction.',
    },
    {
      icon: UserCheck,
      title: 'You never speak to your landlord – we handle everything',
      description:
        'Once you decide to proceed, our partner solicitors manage all scheme searches, legal letters, and negotiations on your behalf.',
    },
  ];

  return (
    <section id="still-claim" className="py-18 sm:py-20 bg-slate-900 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Tenant Protection Rights · Housing Act 2004
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight text-balance">
            You can still claim if…
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Most tenants assume it is too late once a tenancy ends or a deposit is returned. UK housing law protects your right to claim in all of these situations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-950/80 border border-slate-800 p-6 sm:p-7 flex items-start gap-4 hover:border-slate-700 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenQuiz}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-900/30 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>Check My Claim in 60 Seconds</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
