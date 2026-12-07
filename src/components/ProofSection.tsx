import React from 'react';
import { Star, ShieldCheck, ExternalLink, MapPin, Award } from 'lucide-react';
import { CmsContent } from '../types';

interface ProofSectionProps {
  cms: CmsContent;
}

export const ProofSection: React.FC<ProofSectionProps> = ({ cms }) => {
  const cases = (cms.caseResults && cms.caseResults.length > 0 ? cms.caseResults : []).slice(0, 3);

  return (
    <section id="proof" className="py-18 sm:py-20 bg-slate-950 text-slate-100 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Proven Tenant Outcomes & Independent Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight text-balance">
            Real Case Results & Verified Client Trust
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Thousands of renters across England and Wales have used our intake team and SRA-regulated solicitor partners to recover statutory deposit compensation.
          </p>
        </div>

        {/* 3 Real Case Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between space-y-5 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-800 pb-4">
                  <div>
                    <div className="text-base font-bold text-white">{item.name}</div>
                    <div className="text-xs text-slate-400 inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{item.city}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Recovered</div>
                    <div className="text-2xl font-black text-emerald-400 font-numeric tabular-nums">
                      {item.amount}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="text-xs font-semibold text-blue-400">
                Verified Housing Act 2004 Settlement
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Proof Strip: Reviews Widget + SRA/Company Regulation Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Trustpilot / Google Reviews Widget */}
          <div className="lg:col-span-6 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-emerald-400">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                ))}
                <span className="ml-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  {cms.reviewPlatform || 'Trustpilot'}
                </span>
              </div>
              <div className="text-xl font-extrabold text-white font-display">
                {cms.stats.clientRating}
              </div>
              <p className="text-xs text-slate-400">
                Based on {cms.reviewCount || '1,240+ verified reviews'} · {cms.tenantsHelped}
              </p>
            </div>

            <a
              href={cms.reviewUrl || 'https://uk.trustpilot.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold rounded-xl transition-colors shrink-0"
            >
              <span>Read Verified Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Regulation Badge + Company Number */}
          <div className="lg:col-span-6 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Regulated Legal Standards</span>
                </div>
                <div className="text-xs text-slate-300 font-medium">
                  {cms.sraNumber} · {cms.companyName}
                </div>
                <div className="text-xs text-slate-400 font-data">
                  Company Reg No: {cms.companyNumber} · England & Wales
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400 sm:text-right">
              <div className="font-semibold text-white">Total Recovered</div>
              <div className="text-lg font-black text-emerald-400 font-numeric tabular-nums">
                {cms.stats.claimsRecovered}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
