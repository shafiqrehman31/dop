import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StillClaimSection } from './components/StillClaimSection';
import { HowItWorks } from './components/HowItWorks';
import { FeeSection } from './components/FeeSection';
import { ProofSection } from './components/ProofSection';
import { DepositCalculator } from './components/DepositCalculator';
import { ServicesOverview } from './components/ServicesOverview';
import { InquiryForm } from './components/InquiryForm';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { EligibilityQuiz, ThankYouSubmission } from './components/EligibilityQuiz';
import { ThankYouPage } from './components/ThankYouPage';
import { LegalModal, LegalDocType } from './components/LegalModal';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { LeadsManager } from './components/admin/LeadsManager';
import { AnalyticsView } from './components/admin/AnalyticsView';
import { CmsEditor } from './components/admin/CmsEditor';
import { CrmSettings } from './components/admin/CrmSettings';
import { SecuritySettings } from './components/admin/SecuritySettings';

import { CmsContent, Lead, DEFAULT_CMS } from './types';
import { getCms, getLeads, verifyCurrentAuth, getCachedCms } from './services/api';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const customAdminSlug = (import.meta.env.VITE_ADMIN_PATH || 'admin').replace(/^\/+/, '').toLowerCase();

  const resolveRoute = (overridePath?: string): '/' | '/admin' | '/thank-you' => {
    if (overridePath) {
      const clean = overridePath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
      if (clean === '/thank-you') return '/thank-you';
      if (clean.startsWith('/admin') || clean.startsWith(`/${customAdminSlug}`)) return '/admin';
      return '/';
    }
    if (typeof window === 'undefined') return '/';
    const hash = window.location.hash.replace('#', '').replace(/^\/+/, '').toLowerCase();
    const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
    if (
      hash.startsWith(customAdminSlug) ||
      path.startsWith(`/${customAdminSlug}`) ||
      hash.startsWith('admin') ||
      path.startsWith('/admin') ||
      hash.startsWith('portal') ||
      path.startsWith('/portal')
    ) {
      return '/admin';
    }
    if (path === '/thank-you' || hash.startsWith('thank-you')) {
      return '/thank-you';
    }
    return '/';
  };

  // Navigation / Route state
  const [currentPath, setCurrentPath] = useState<'/' | '/admin' | '/thank-you'>(() =>
    resolveRoute(initialPath)
  );
  const [lastSubmission, setLastSubmission] = useState<ThankYouSubmission | null>(null);

  // CMS content state with permanent cached fallback
  const [cms, setCms] = useState<CmsContent>(() => {
    const cached = getCachedCms();
    return cached ? { ...DEFAULT_CMS, ...cached } : DEFAULT_CMS;
  });

  // Quiz Modal state
  const [quizOpen, setQuizOpen] = useState(false);
  const [initialQuizDeposit, setInitialQuizDeposit] = useState<number>(1200);
  const [initialQuizRenewals, setInitialQuizRenewals] = useState<number>(1);
  const [initialQuizBreach, setInitialQuizBreach] = useState<string>('no');

  // Legal Modal state
  const [legalModalType, setLegalModalType] = useState<LegalDocType | null>(null);

  // Admin state
  const [adminUser, setAdminUser] = useState<any>(null);
  const [adminTab, setAdminTab] = useState<'leads' | 'analytics' | 'cms' | 'crm' | 'security'>('leads');
  const [adminLeads, setAdminLeads] = useState<Lead[]>([]);
  const [newLeadsCount, setNewLeadsCount] = useState<number>(0);

  // Listen to hash / popstate changes
  useEffect(() => {
    const handleUrlChange = () => {
      setCurrentPath(resolveRoute());
    };
    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  // Update document title on route switches
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (currentPath === '/thank-you') {
      document.title = 'Thank You – Your Deposit Claim Check | Deposit Claim';
    } else if (currentPath === '/admin') {
      document.title = `Admin Portal | ${cms.siteName}`;
    } else {
      document.title = `${cms.siteName} – Claim Up To 3x Your Tenancy Deposit Back`;
    }
  }, [currentPath, cms.siteName]);

  // Fetch dynamic CMS content from server in background
  const loadCmsData = async () => {
    try {
      const data = await getCms();
      if (data) setCms(data);
    } catch (err) {
      console.warn('Falling back to default built-in CMS content:', err);
    }
  };

  useEffect(() => {
    loadCmsData();
  }, []);

  // Check auth if on admin route
  useEffect(() => {
    if (currentPath === '/admin') {
      verifyCurrentAuth().then((res) => {
        if (res && res.user) {
          setAdminUser(res.user);
        } else {
          setAdminUser(null);
        }
      });
    }
  }, [currentPath]);

  // Automatically fetch leads whenever authenticated as admin
  useEffect(() => {
    if (adminUser) {
      loadAdminLeads();
    }
  }, [adminUser]);

  const loadAdminLeads = async () => {
    try {
      const leads = await getLeads();
      setAdminLeads(leads);
      const unread = leads.filter((l) => l.status === 'new').length;
      setNewLeadsCount(unread);
    } catch (err) {
      console.error('Error loading leads:', err);
    }
  };

  const handleStartQuiz = (deposit?: number) => {
    if (deposit) setInitialQuizDeposit(deposit);
    setQuizOpen(true);
  };

  const handleStartQuizWithData = (data: { deposit: number; renewals: number; breachType: string }) => {
    setInitialQuizDeposit(data.deposit);
    setInitialQuizRenewals(data.renewals);
    setInitialQuizBreach(data.breachType);
    setQuizOpen(true);
  };

  const handleScrollTo = (id: string) => {
    if (typeof document === 'undefined') return;
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToThankYou = (submission: ThankYouSubmission) => {
    setLastSubmission(submission);
    setQuizOpen(false);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/thank-you');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath('/thank-you');
  };

  const navigateToHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath('/');
  };

  if (!cms) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono">Loading Deposit Claim...</span>
        </div>
      </div>
    );
  }

  // --- ADMIN PORTAL ROUTE ---
  if (currentPath === '/admin') {
    if (!adminUser) {
      return (
        <AdminLogin
          cms={cms}
          onLoginSuccess={(user) => {
            setAdminUser(user);
            loadAdminLeads();
          }}
          onNavigateHome={navigateToHome}
        />
      );
    }

    return (
      <AdminLayout
        activeTab={adminTab}
        onSelectTab={setAdminTab}
        cms={cms}
        onLogout={() => {
          setAdminUser(null);
          navigateToHome();
        }}
        onViewPublicSite={navigateToHome}
        newLeadsCount={newLeadsCount}
        onNewLeadReceived={(lead) => {
          setAdminLeads((prev) => [lead, ...prev]);
          setNewLeadsCount((prev) => prev + 1);
        }}
      >
        {adminTab === 'leads' && (
          <LeadsManager
            leads={adminLeads}
            onRefresh={loadAdminLeads}
          />
        )}

        {adminTab === 'analytics' && <AnalyticsView />}

        {adminTab === 'cms' && (
          <CmsEditor
            cms={cms}
            onCmsUpdated={(updated) => setCms(updated)}
          />
        )}

        {adminTab === 'crm' && <CrmSettings />}

        {adminTab === 'security' && <SecuritySettings />}
      </AdminLayout>
    );
  }

  // --- DEDICATED THANK-YOU CONVERSION PAGE (/thank-you) ---
  if (currentPath === '/thank-you') {
    return (
      <>
        <ThankYouPage
          cms={cms}
          initialSubmission={lastSubmission}
          onNavigateHome={navigateToHome}
          onOpenQuiz={() => {
            navigateToHome();
            handleStartQuiz();
          }}
          onOpenLegal={(type) => setLegalModalType(type)}
        />
        <LegalModal
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
          cms={cms}
        />
      </>
    );
  }

  // --- PUBLIC LANDING PAGE ROUTE (/) ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white pb-16 md:pb-0">
      <Header
        cms={cms}
        onOpenQuiz={() => handleStartQuiz()}
        onScrollTo={handleScrollTo}
        onNavigateHome={navigateToHome}
      />

      <main>
        {/* 2. Hero Section + Inline 3x Claim Calculator */}
        <Hero
          cms={cms}
          onStartQuiz={handleStartQuiz}
          onScrollTo={handleScrollTo}
        />

        {/* 4. You Can Still Claim If... */}
        <StillClaimSection onOpenQuiz={() => handleStartQuiz()} />

        {/* 5. How It Works (3 Crisp Steps) */}
        <HowItWorks onOpenQuiz={() => handleStartQuiz()} />

        {/* 6. No Win, No Fee Breakdown Section */}
        <FeeSection cms={cms} onOpenQuiz={() => handleStartQuiz()} />

        {/* 7. Proof Section: 3 Case Results, Reviews & SRA Regulation Badge */}
        <ProofSection cms={cms} />

        {/* Detailed Interactive Deposit Calculator */}
        <DepositCalculator onStartQuizWithData={handleStartQuizWithData} />

        {/* Statutory Breach Types Overview */}
        <ServicesOverview cms={cms} onOpenQuiz={() => handleStartQuiz()} />

        {/* 8. FAQs (6 Core Client Questions) */}
        <FaqSection cms={cms} />

        {/* 9. Final Conversion CTA */}
        <FinalCtaSection cms={cms} onOpenQuiz={() => handleStartQuiz()} />

        {/* Direct Solicitor Case Review Inquiry Form */}
        <InquiryForm
          cms={cms}
          onSuccessSubmitted={adminUser ? loadAdminLeads : undefined}
          onSuccessRedirectToThankYou={navigateToThankYou}
        />
      </main>

      {/* 10. Footer */}
      <Footer
        cms={cms}
        onScrollTo={handleScrollTo}
        onOpenQuiz={() => handleStartQuiz()}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* 3. Streamlined 4-Step Eligibility Quiz Modal */}
      <EligibilityQuiz
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        initialDeposit={initialQuizDeposit}
        initialRenewals={initialQuizRenewals}
        initialBreach={initialQuizBreach}
        onSuccessSubmitted={adminUser ? loadAdminLeads : undefined}
        onSuccessRedirectToThankYou={navigateToThankYou}
      />

      {/* Legal Modals (Privacy, Terms, Complaints, Cookies) */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        cms={cms}
      />
    </div>
  );
}
