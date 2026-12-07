import React from 'react';
import { Scale, ShieldCheck, FileText, Lock, BookOpen, Phone, MessageCircle } from 'lucide-react';
import { CmsContent } from '../types';
import { LegalDocType } from './LegalModal';
import { formatTelHref, formatWhatsAppUrl } from './Header';
import heroBackdropImg from '../assets/images/hero_london_residential_backdrop_1790957970822.jpg';

interface FooterProps {
  cms: CmsContent;
  onScrollTo: (id: string) => void;
  onOpenQuiz: () => void;
  onOpenLegal: (type: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ cms, onScrollTo, onOpenQuiz, onOpenLegal }) => {
  const telHref = formatTelHref(cms.contactPhone);
  const whatsappHref = formatWhatsAppUrl(
    cms.whatsappNumber || cms.contactPhone,
    `Hi ${cms.siteName}, I'd like to ask about claiming tenancy deposit compensation.`
  );

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 text-xs relative overflow-hidden">
      {/* Background Architectural Backdrop Image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroBackdropImg}
          alt="UK residential architecture backdrop"
          className="w-full h-full object-cover object-bottom filter brightness-[0.60] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-950/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          {/* Brand & Company Registration (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              {cms.logoUrl ? (
                <img
                  src={cms.logoUrl}
                  alt={cms.siteName}
                  className="h-8 w-auto max-w-[160px] object-contain filter brightness-95"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <>
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                    <Scale className="w-4 h-4" />
                  </div>
                  <span className="text-lg font-bold text-white font-display">
                    {cms.siteName}
                  </span>
                </>
              )}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Compensation is 1–3x the deposit per breach, decided by the court.
            </p>

            <div className="space-y-1 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{cms.companyName} · Company No. {cms.companyNumber}</span>
              </div>
              <div className="pl-6 text-slate-400">
                {cms.sraNumber} · Registered in England & Wales
              </div>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Claim Resources
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  60-Second Claim Check
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('still-claim')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Can I Still Claim?
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('fees')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  No Win, No Fee Breakdown
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('proof')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Case Results & Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('calculator')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Detailed Deposit Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Pages Column (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Policies & Legal
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Lock className="w-3 h-3 text-blue-400" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('complaints')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <BookOpen className="w-3 h-3 text-blue-400" />
                  <span>Complaints Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <FileText className="w-3 h-3 text-blue-400" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('cookies')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3 h-3 text-blue-400" />
                  <span>Cookie Policy</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Contact & Opening Hours
            </div>

            <div className="space-y-1.5">
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-blue-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>{cms.contactPhone}</span>
              </a>
              <div className="text-slate-400">{cms.openingHours}</div>
            </div>

            <div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <p className="text-xs text-slate-300">
              Email:{' '}
              <a href={`mailto:${cms.contactEmail}`} className="text-blue-400 hover:underline">
                {cms.contactEmail}
              </a>
            </p>
            <p className="text-xs text-slate-400">
              Office: {cms.officeAddress}
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-slate-900 text-[11px] text-slate-400 space-y-3">
          <p className="leading-relaxed text-slate-300">
            Compensation is 1–3x the deposit per breach, decided by the court. {cms.legalDisclaimer}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-slate-500">
            <div>
              © 2026 {cms.companyName} (Company No. {cms.companyNumber}) · {cms.sraNumber}. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenLegal('complaints')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Complaints Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenLegal('cookies')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Cookie Notice
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
