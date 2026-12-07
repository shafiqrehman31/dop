import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  PhoneCall,
  Mail,
  MessageCircle,
  ArrowLeft,
  Clock,
  Eye,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { CmsContent } from '../types';
import { ThankYouSubmission } from './EligibilityQuiz';
import { Header, formatTelHref, formatWhatsAppUrl } from './Header';
import { Footer } from './Footer';
import { LegalDocType } from './LegalModal';

interface ThankYouPageProps {
  cms: CmsContent;
  initialSubmission: ThankYouSubmission | null;
  onNavigateHome: () => void;
  onOpenQuiz: () => void;
  onOpenLegal: (type: LegalDocType) => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({
  cms,
  initialSubmission,
  onNavigateHome,
  onOpenQuiz,
  onOpenLegal,
}) => {
  const [submission, setSubmission] = useState<ThankYouSubmission | null>(initialSubmission);
  const [showEmailPreview, setShowEmailPreview] = useState(false);

  useEffect(() => {
    if (!submission && typeof window !== 'undefined') {
      try {
        const stored = window.sessionStorage.getItem('deposit_claim_thankyou_payload');
        if (stored) {
          setSubmission(JSON.parse(stored));
        }
      } catch {}
    }
  }, [submission]);

  const keepPct = Math.min(95, Math.max(50, Number(cms.clientKeepPercentage) || 75));
  const telHref = formatTelHref(cms.contactPhone);
  const whatsappHref = formatWhatsAppUrl(
    cms.whatsappNumber || cms.contactPhone,
    submission
      ? `Hi ${cms.siteName}, I just submitted my claim check (Ref #${submission.id}) and would like to speak with the team.`
      : `Hi ${cms.siteName}, I have a question about my tenancy deposit claim.`
  );

  const protectionLabel =
    submission?.protectedWithin30Days === 'no'
      ? 'Not protected within 30 days (Up to 3x Claim)'
      : submission?.protectedWithin30Days === 'late'
      ? 'Protected late (Over 30-day statutory deadline)'
      : submission?.protectedWithin30Days === 'dont_know'
      ? 'Not sure — Free scheme search requested'
      : 'Protected / Prescribed Info review requested';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-16 md:pb-0">
      <Header
        cms={cms}
        onOpenQuiz={onOpenQuiz}
        onScrollTo={() => onNavigateHome()}
        onNavigateHome={onNavigateHome}
      />

      <main className="flex-1 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Top Status Card */}
          <div className="rounded-2xl bg-slate-900 border border-emerald-500/30 p-6 sm:p-10 text-center space-y-5 shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {submission ? `Claim Reference #${submission.id}` : 'Submission Confirmed'}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight text-balance">
                Thank You{submission?.name ? `, ${submission.name}` : ''}. Your Claim Check Is Confirmed.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                We have logged your tenancy deposit inquiry and sent a confirmation email with your full details.
              </p>
            </div>

            {submission && (
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 max-w-lg mx-auto space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Estimated Compensation Range (1–3x Deposit)
                </div>
                <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-numeric tabular-nums">
                  £{submission.minComp.toLocaleString()} – £{submission.maxComp.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400">
                  Based on a £{submission.depositAmount.toLocaleString()} deposit · No Win, No Fee (Keep at least {keepPct}%)
                </div>
              </div>
            )}
          </div>

          {/* Priority Callback Notice */}
          <div className="rounded-2xl bg-slate-900 border border-blue-500/40 p-6 sm:p-7 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Priority Callback Notification
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  Our team will call you shortly
                  {submission?.phone ? ` on ${submission.phone}` : ''}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  A specialist claims handler will speak with you to verify your tenancy dates, search DPS, TDS, and MyDeposits, and confirm the next steps. Remember: your landlord is never contacted unless you ask us to proceed.
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-400 pt-1">
                  <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Opening hours: {cms.openingHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submitted Details Summary Table */}
          {submission && (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
              <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-white">
                  Summary of Your Submitted Details
                </h3>
                <button
                  type="button"
                  onClick={() => setShowEmailPreview(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 hover:text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Confirmation Email</span>
                </button>
              </div>

              <div className="divide-y divide-slate-800 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3">
                  <span className="text-slate-400">Claim Reference</span>
                  <span className="sm:col-span-2 font-data font-bold text-white">#{submission.id}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3 bg-slate-950/40">
                  <span className="text-slate-400">Full Name</span>
                  <span className="sm:col-span-2 font-semibold text-white">{submission.name}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3">
                  <span className="text-slate-400">Phone Number</span>
                  <span className="sm:col-span-2 font-semibold text-blue-400 font-data">{submission.phone}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3 bg-slate-950/40">
                  <span className="text-slate-400">Email Address</span>
                  <span className="sm:col-span-2 text-slate-200 font-data">{submission.email}</span>
                </div>
                {submission.postcode && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3">
                    <span className="text-slate-400">Property Postcode</span>
                    <span className="sm:col-span-2 font-semibold text-white font-data">{submission.postcode}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3 bg-slate-950/40">
                  <span className="text-slate-400">Deposit Amount</span>
                  <span className="sm:col-span-2 font-bold text-white font-numeric tabular-nums">
                    £{submission.depositAmount.toLocaleString()}
                  </span>
                </div>
                {submission.tenancyStartWindow && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3">
                    <span className="text-slate-400">Tenancy Started</span>
                    <span className="sm:col-span-2 text-slate-200">{submission.tenancyStartWindow}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3 bg-slate-950/40">
                  <span className="text-slate-400">30-Day Certificate</span>
                  <span className="sm:col-span-2 font-medium text-amber-300">{protectionLabel}</span>
                </div>
                {submission.tenancyStatus && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3">
                    <span className="text-slate-400">Living Status</span>
                    <span className="sm:col-span-2 text-slate-200">
                      {submission.tenancyStatus === 'current_tenant' ? 'Still living at property' : 'Moved out within last 6 years'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Direct Contact & Navigation Actions */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call {cms.contactPhone}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </button>
          </div>
        </div>
      </main>

      <Footer
        cms={cms}
        onScrollTo={() => onNavigateHome()}
        onOpenQuiz={onOpenQuiz}
        onOpenLegal={onOpenLegal}
      />

      {/* Email Template Preview Modal */}
      {showEmailPreview && submission && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowEmailPreview(false)}
        >
          <div
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-950 px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <div>
                  <div className="text-xs font-bold text-white">Confirmation Email Sent</div>
                  <div className="text-[11px] text-slate-400 font-data">
                    To: {submission.email} · Ref #{submission.id}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowEmailPreview(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs bg-slate-950">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sm font-bold text-white">
                  Dear {submission.name},
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Thank you for submitting your tenancy deposit claim inquiry with {cms.siteName}. Our team will call you shortly on{' '}
                  <strong className="text-blue-400">{submission.phone}</strong> to verify your tenancy details and confirm your statutory claim.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Submitted Case Summary</span>
                </div>
                <p className="text-slate-300">Deposit Paid: £{submission.depositAmount.toLocaleString()}</p>
                <p className="text-emerald-400 font-bold">
                  Est. Statutory Compensation: £{submission.minComp.toLocaleString()} – £{submission.maxComp.toLocaleString()}
                </p>
                <p className="text-slate-300">Protection Status: {protectionLabel}</p>
              </div>
            </div>

            <div className="bg-slate-950 px-5 py-3 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => typeof window !== 'undefined' && window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEmailPreview(false)}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
