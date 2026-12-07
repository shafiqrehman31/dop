import React, { useState } from 'react';
import { ShieldCheck, Menu, X, Scale, Phone, MessageCircle, Clock } from 'lucide-react';
import { CmsContent } from '../types';

interface HeaderProps {
  cms: CmsContent;
  onOpenQuiz: () => void;
  onScrollTo: (id: string) => void;
  onNavigateHome?: () => void;
}

export function formatWhatsAppUrl(rawNumber: string, text?: string): string {
  const digits = (rawNumber || '447700900123').replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `44${digits.slice(1)}` : digits;
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${intl}${query}`;
}

export function formatTelHref(phone: string): string {
  return `tel:${(phone || '08000485321').replace(/[^+\d]/g, '')}`;
}

export const Header: React.FC<HeaderProps> = ({ cms, onOpenQuiz, onScrollTo, onNavigateHome }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const telHref = formatTelHref(cms.contactPhone);
  const whatsappHref = formatWhatsAppUrl(
    cms.whatsappNumber || cms.contactPhone,
    `Hi ${cms.siteName}, I would like to check my tenancy deposit claim.`
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100 transition-all">
        {/* Top Sticky Contact & Hours Bar (Client Brief Item 1) */}
        <div className="bg-slate-900 border-b border-slate-800/80 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-200">
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-blue-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Call {cms.contactPhone}</span>
              </a>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="flex items-center gap-1.5 text-slate-300 text-[11px] sm:text-xs">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{cms.openingHours}</span>
            </div>
          </div>
        </div>

        {/* Primary Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateHome) {
                    onNavigateHome();
                  } else if (typeof window !== 'undefined') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg py-1"
              >
                {cms.logoUrl ? (
                  <img
                    src={cms.logoUrl}
                    alt={cms.siteName}
                    className="h-9 w-auto max-w-[180px] object-contain"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-900/40">
                      <Scale className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white font-display">
                      {cms.siteName}
                    </span>
                  </div>
                )}
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
              <button
                type="button"
                onClick={() => onScrollTo('still-claim')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Eligibility
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('how-it-works')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('fees')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                No Win No Fee
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('proof')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Case Results
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('faqs')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                FAQs
              </button>
            </nav>

            {/* Primary CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onOpenQuiz();
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm shadow-blue-900/30 transition-all cursor-pointer whitespace-nowrap active:scale-[0.98]"
              >
                <ShieldCheck className="w-4 h-4 mr-2" />
                {cms.ctaText || 'Check My Claim'}
              </button>
            </div>

            {/* Mobile controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onOpenQuiz();
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg min-h-[38px]"
              >
                {cms.ctaText || 'Check My Claim'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 pt-3 pb-6 space-y-2">
            <button
              type="button"
              onClick={() => {
                onScrollTo('still-claim');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              Can I Still Claim?
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollTo('how-it-works');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollTo('fees');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              No Win No Fee
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollTo('proof');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              Case Results & Reviews
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollTo('faqs');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollTo('contact');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-sm font-medium text-slate-200 hover:text-white"
            >
              Contact Us
            </button>
          </div>
        )}
      </header>

      {/* Sticky Mobile Click-to-Call Bar (Client Brief Technical Fix: Click-to-call on mobile) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-3 py-2.5 flex items-center gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.5)]">
        <a
          href={telHref}
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold transition-colors"
        >
          <Phone className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Call {cms.contactPhone}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-3.5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
          aria-label="WhatsApp Us"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onOpenQuiz}
          className="min-h-[44px] px-3.5 inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          Check Claim
        </button>
      </div>
    </>
  );
};
