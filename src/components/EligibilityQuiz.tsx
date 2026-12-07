import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  Phone,
  Mail,
  User,
  MapPin,
} from 'lucide-react';
import { submitLead, trackQuizStart } from '../services/api';

export interface ThankYouSubmission {
  id: string;
  source: 'quiz' | 'inquiry_form';
  name: string;
  email: string;
  phone: string;
  postcode?: string;
  depositAmount: number;
  tenancyStartWindow?: string;
  protectedWithin30Days: string;
  tenancyStatus?: string;
  minComp: number;
  maxComp: number;
  message?: string;
  submittedAt: string;
  emailConfirmation?: {
    subject?: string;
    html?: string;
    recipient?: string;
  };
}

interface EligibilityQuizProps {
  isOpen: boolean;
  onClose: () => void;
  initialDeposit?: number;
  initialRenewals?: number;
  initialBreach?: string;
  onSuccessSubmitted?: () => void;
  onSuccessRedirectToThankYou?: (submission: ThankYouSubmission) => void;
}

export function triggerConversionTracking(submission: ThankYouSubmission) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem('deposit_claim_thankyou_payload', JSON.stringify(submission));
  } catch {}
  try {
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'claim_form_submitted',
      lead_id: submission.id,
      lead_source: submission.source,
      value: submission.depositAmount,
      currency: 'GBP',
    });
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'conversion', {
        value: submission.depositAmount,
        currency: 'GBP',
        transaction_id: submission.id,
      });
    }
  } catch {}
}

export const EligibilityQuiz: React.FC<EligibilityQuizProps> = ({
  isOpen,
  onClose,
  initialDeposit,
  initialRenewals,
  initialBreach,
  onSuccessSubmitted,
  onSuccessRedirectToThankYou,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Quiz step answers
  const [tenancyStartWindow, setTenancyStartWindow] = useState<string>('');
  const [withinSixYears, setWithinSixYears] = useState<boolean>(true);
  const [depositAmount, setDepositAmount] = useState<number>(initialDeposit || 1200);
  const [protectionStatus, setProtectionStatus] = useState<'yes' | 'no' | 'dont_know'>('no');
  const [tenancyStatus, setTenancyStatus] = useState<'current_tenant' | 'moved_out'>('moved_out');

  // Step 4 contact fields
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [postcode, setPostcode] = useState<string>('');
  const [consent, setConsent] = useState<boolean>(true);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrorMsg(null);
      setTenancyStartWindow('');
      setWithinSixYears(true);
      trackQuizStart();
      if (typeof initialDeposit === 'number' && initialDeposit > 0) {
        setDepositAmount(initialDeposit);
      }
      if (initialBreach === 'yes' || initialBreach === 'no' || initialBreach === 'dont_know') {
        setProtectionStatus(initialBreach);
      }
    }
  }, [isOpen, initialDeposit, initialBreach]);

  if (!isOpen) return null;

  const safeDeposit =
    typeof depositAmount === 'number' && !Number.isNaN(depositAmount) && depositAmount > 0
      ? depositAmount
      : 1200;
  const termsCount = 1 + (typeof initialRenewals === 'number' && !Number.isNaN(initialRenewals) ? initialRenewals : 0);
  const multiplier = protectionStatus === 'no' ? 3 : protectionStatus === 'dont_know' ? 3 : 2;
  const estimatedMin = Math.round(safeDeposit * 1 * termsCount);
  const estimatedMax = Math.round(safeDeposit * multiplier * termsCount);

  const totalSteps = 4;

  const handleSubmitFinal = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your name, phone number, and email address to see your result.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitLead({
        source: 'quiz',
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        postcode: postcode.trim().toUpperCase(),
        depositAmount: safeDeposit,
        tenancyStartWindow,
        renewalsCount: typeof initialRenewals === 'number' ? initialRenewals : 0,
        propertyLocation: 'england_wales',
        paidWithinSixYears: true,
        protectedWithin30Days: protectionStatus,
        receivedPrescribedInfo: protectionStatus === 'yes' ? 'dont_know' : 'no',
        hasTenancyAgreement: 'yes',
        tenancyStatus,
        estimatedCompensationMin: estimatedMin,
        estimatedCompensationMax: estimatedMax,
      });

      const leadRef = res.leadId || (res as any)?.lead?.id || `DC-${Date.now().toString().slice(-6)}`;
      const submission: ThankYouSubmission = {
        id: leadRef,
        source: 'quiz',
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        postcode: postcode.trim().toUpperCase(),
        depositAmount: safeDeposit,
        tenancyStartWindow: tenancyStartWindow || 'Within last 6 years',
        protectedWithin30Days: protectionStatus,
        tenancyStatus,
        minComp: estimatedMin,
        maxComp: estimatedMax,
        submittedAt: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        emailConfirmation: (res as any)?.emailConfirmation || (res as any)?.lead?.emailConfirmation,
      };

      triggerConversionTracking(submission);
      if (onSuccessSubmitted) onSuccessSubmitted();
      if (onSuccessRedirectToThankYou) {
        onSuccessRedirectToThankYou(submission);
      } else {
        onClose();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-bold text-white tracking-tight">
              60-Second Claim Check
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors text-sm font-semibold cursor-pointer"
            aria-label="Close eligibility check"
          >
            ✕
          </button>
        </div>

        {/* Progress Bar */}
        {withinSixYears && (
          <div className="w-full bg-slate-800 h-1.5">
            <div
              className="bg-blue-600 h-1.5 transition-all duration-300 ease-out"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {!withinSixYears ? (
            <div className="py-4 space-y-5 text-center">
              <div className="w-14 h-14 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Tenancies Older Than 6 Years Are Outside Statutory Limit
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Under the Limitation Act 1980, deposit compensation claims must be started within 6 years of when the deposit was paid or renewed. If your tenancy renewed within the last 6 years, you may still qualify.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setWithinSixYears(true);
                    setStep(1);
                  }}
                  className="px-4 py-2.5 bg-slate-800 text-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-700 cursor-pointer"
                >
                  Change Answer
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-500 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Step Counter */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold">
                  Question {step} of {totalSteps}
                </span>
                <span className="text-blue-400 font-semibold font-numeric">
                  Deposit: £{safeDeposit.toLocaleString()} (Up to £{(safeDeposit * 3).toLocaleString()})
                </span>
              </div>

              {/* STEP 1: When did your tenancy start? */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                      1. When did your tenancy start?
                    </h3>
                    <p className="text-xs text-slate-400">
                      Claims can go back up to 6 years—including renewals of an older tenancy.
                    </p>
                  </div>

                  {/* Deposit amount confirmation */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3">
                    <label htmlFor="quiz-deposit-amount" className="text-xs font-medium text-slate-300">
                      Deposit paid (£):
                    </label>
                    <input
                      id="quiz-deposit-amount"
                      type="number"
                      min={100}
                      max={25000}
                      step={50}
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(Number(e.target.value))}
                      className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-bold text-white font-numeric text-right focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {[
                      { label: 'Within the last 12 months', sub: 'Started in the past year' },
                      { label: '1 to 3 years ago', sub: 'Eligible within 6-year rule' },
                      { label: '3 to 6 years ago', sub: 'Still within 6-year limit' },
                      { label: 'More than 6 years ago', sub: 'Check if renewed recently' },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setTenancyStartWindow(opt.label);
                          if (opt.label === 'More than 6 years ago') {
                            setWithinSixYears(false);
                          } else {
                            setWithinSixYears(true);
                            setStep(2);
                          }
                        }}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          tenancyStartWindow === opt.label
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <div className="font-bold text-sm text-white">{opt.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Did you get a deposit protection certificate within 30 days? */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                      2. Did you get a deposit protection certificate within 30 days?
                    </h3>
                    <p className="text-xs text-slate-400">
                      Landlords must register your deposit in DPS, TDS, or MyDeposits and issue the certificate within 30 days.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {[
                      {
                        key: 'no',
                        title: 'No',
                        desc: 'Never received a certificate within 30 days or deposit was unprotected',
                      },
                      {
                        key: 'dont_know',
                        title: 'Not sure',
                        desc: 'We can search all 3 official deposit protection schemes for free',
                      },
                      {
                        key: 'yes',
                        title: 'Yes',
                        desc: 'I received it within 30 days (may still qualify if prescribed info was incomplete)',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setProtectionStatus(opt.key as 'yes' | 'no' | 'dont_know');
                          setStep(3);
                        }}
                        className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          protectionStatus === opt.key
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-base text-white">{opt.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{opt.desc}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Are you still living there? */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                      3. Are you still living there?
                    </h3>
                    <p className="text-xs text-slate-400">
                      Your landlord won't know you checked unless you choose to proceed with a claim.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setTenancyStatus('current_tenant');
                        setStep(4);
                      }}
                      className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                        tenancyStatus === 'current_tenant'
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-bold text-base text-white">Yes</div>
                      <p className="text-xs text-slate-400 mt-1">
                        Still renting this property — check stays 100% confidential
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTenancyStatus('moved_out');
                        setStep(4);
                      }}
                      className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                        tenancyStatus === 'moved_out'
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-bold text-base text-white">Moved out in last 6 years</div>
                      <p className="text-xs text-slate-400 mt-1">
                        Even if you already got your deposit back
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Name · Phone · Email -> See My Result */}
              {step === 4 && (
                <form onSubmit={handleSubmitFinal} className="space-y-5">
                  <div className="bg-slate-950 rounded-xl p-4 border border-emerald-500/40 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Preliminary Estimate Ready
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-slate-400">Potential Statutory Claim:</span>
                      <span className="text-xl sm:text-2xl font-black text-emerald-400 font-numeric tabular-nums">
                        £{estimatedMin.toLocaleString()} – £{estimatedMax.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white font-display">
                      4. Enter your details to see your full result
                    </h3>
                    <p className="text-xs text-slate-400">
                      No obligation · No win, no fee · We never contact your landlord without permission.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-300 font-medium block mb-1">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            type="tel"
                            required
                            placeholder="07123 456789"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-slate-300 font-medium block mb-1">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            type="email"
                            required
                            placeholder="alex@example.co.uk"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">
                        Rented Property Postcode (Optional)
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="text"
                          placeholder="e.g. M5 3EB"
                          value={postcode}
                          onChange={(e) => setPostcode(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 uppercase"
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-700 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-[11px] text-slate-400 leading-normal">
                        I consent to Deposit Claim contacting me regarding my free tenancy deposit eligibility check and scheme verification.
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-red-950/60 border border-red-800 rounded-lg text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || !consent}
                    className="w-full min-h-[48px] py-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-base rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Calculating Your Result...</span>
                    ) : (
                      <>
                        <span>See My Result</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Back link when step > 1 */}
              {step > 1 && (
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to previous question</span>
                  </button>
                  <span className="text-[11px] text-slate-500">100% Confidential</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
