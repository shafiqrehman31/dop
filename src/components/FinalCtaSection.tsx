import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { CmsContent } from '../types';
import { formatWhatsAppUrl } from './Header';

interface FinalCtaSectionProps {
  cms: CmsContent;
  onOpenQuiz: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ cms, onOpenQuiz }) => {
  const whatsappHref = formatWhatsAppUrl(
    cms.whatsappNumber || cms.contactPhone,
    `Hi ${cms.siteName}, I'd like to check if I can claim back up to 3x my tenancy deposit.`
  );

  return (
    <section className="py-18 sm:py-20 bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
          <ShieldCheck className="w-4 h-4" />
          <span>No Win, No Fee · 100% Confidential</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white text-balance">
          Find Out What Your Landlord Owes You – It Takes 60 Seconds.
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Even if you moved out years ago or got your original deposit back, you could still be owed 1x to 3x compensation for non-protection or late protection.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onOpenQuiz}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base rounded-xl shadow-lg shadow-blue-900/40 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>{cms.ctaText || 'Check My Claim'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-900/30 transition-all"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
