export interface Lead {
  id: string;
  source: 'quiz' | 'calculator' | 'inquiry_form';
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  postcode: string;
  depositAmount: number;
  tenancyDurationMonths?: number;
  tenancyStartWindow?: string;
  renewalsCount: number;
  propertyLocation: 'england_wales' | 'scotland' | 'northern_ireland';
  paidWithinSixYears: boolean;
  protectedWithin30Days: 'yes' | 'no' | 'dont_know' | 'late';
  receivedPrescribedInfo: 'yes' | 'no' | 'dont_know';
  hasTenancyAgreement: 'yes' | 'no' | 'retrieving';
  tenancyStatus: 'current_tenant' | 'moved_out';
  estimatedCompensationMin: number;
  estimatedCompensationMax: number;
  status: 'new' | 'contacted' | 'in_review' | 'qualified' | 'closed';
  notes?: string;
  pipedriveSynced: boolean;
  pipedriveDealId?: string;
  ipAddress?: string;
  message?: string;
  emailConfirmation?: EmailConfirmation;
}

export interface EmailConfirmation {
  sentAt: string;
  recipient: string;
  subject: string;
  html: string;
  previewText?: string;
  deliveryStatus: 'sent' | 'queued' | 'simulated';
}

export interface CaseResult {
  id: string;
  name: string;
  city: string;
  amount: string;
  summary: string;
}

export interface CmsContent {
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  openingHours: string;
  whatsappNumber: string;
  officeAddress: string;
  sraNumber: string;
  companyName: string;
  companyNumber: string;
  tenantsHelped: string;
  reviewPlatform: string;
  reviewUrl: string;
  reviewCount: string;
  clientKeepPercentage: number;
  heroBadge: string;
  heroHeadline: string;
  heroSubtitle: string;
  ctaText: string;
  logoUrl?: string;
  faviconUrl?: string;
  stats: {
    claimsRecovered: string;
    successRate: string;
    averagePayout: string;
    clientRating: string;
  };
  caseResults: CaseResult[];
  services: Array<{
    id: string;
    title: string;
    tagline: string;
    description: string;
    statKicker: string;
  }>;
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
  legalDisclaimer: string;
}

export const DEFAULT_CMS: CmsContent = {
  siteName: 'Deposit Claim',
  tagline: 'UK Tenancy Deposit Claim Specialists',
  contactEmail: 'Info@mydeposit-claim.co.uk',
  contactPhone: '0800 048 5321',
  openingHours: 'Mon – Sat, 8am – 8pm',
  whatsappNumber: '447700900123',
  officeAddress: '2 Exchange Quay Manchester M5 3EB',
  sraNumber: 'SRA No. 649281',
  companyName: 'Deposit Claim Ltd',
  companyNumber: '14289510',
  tenantsHelped: '12,400+ tenants helped',
  reviewPlatform: 'Trustpilot',
  reviewUrl: 'https://uk.trustpilot.com',
  reviewCount: '1,240+ verified reviews',
  clientKeepPercentage: 75,
  heroBadge: 'Regulated Tenancy Deposit Recovery Specialists',
  heroHeadline: "Landlord Didn't Protect Your Deposit? You Could Claim Up To 3x Back.",
  heroSubtitle:
    'No win, no fee. Free 60-second check. Moved out or got your deposit back? You can still claim.',
  ctaText: 'Check My Claim',
  logoUrl: '',
  faviconUrl: '',
  stats: {
    claimsRecovered: '£4.2M+',
    successRate: '98.4%',
    averagePayout: '£2,850',
    clientRating: '4.9★ on Trustpilot',
  },
  caseResults: [
    {
      id: 'case-1',
      name: 'Oliver H.',
      city: 'Manchester',
      amount: '£3,600',
      summary: '£1,200 deposit kept unprotected by private landlord. Recovered 3x statutory compensation without court.',
    },
    {
      id: 'case-2',
      name: 'Sophie D.',
      city: 'London',
      amount: '£4,200',
      summary: 'Protected 48 days after tenancy start and moved out 2 years prior. Full compensation paid in 9 weeks.',
    },
    {
      id: 'case-3',
      name: 'Marcus C.',
      city: 'Birmingham',
      amount: '£2,850',
      summary: 'Deposit refunded on move-out, but prescribed information was never issued within 30 days.',
    },
  ],
  services: [
    {
      id: 'srv-1',
      title: 'Unprotected Deposit Claims',
      tagline: 'Housing Act 2004 Section 213 Enforcement',
      description: 'If your landlord or letting agent kept your deposit in their private bank account without registering it in DPS, TDS, or MyDeposits, they are strictly liable for 1x to 3x the deposit amount in compensation.',
      statKicker: 'Statutory Penalty 1x - 3x Deposit Value',
    },
    {
      id: 'srv-2',
      title: 'Late Deposit Protection Claims',
      tagline: '30-Day Strict Legal Window',
      description: 'Even if your landlord eventually protected your deposit, doing so after the statutory 30-day deadline remains an irrevocable legal breach. You remain fully eligible for compensation.',
      statKicker: 'Late Compliance Does Not Cancel The Breach',
    },
    {
      id: 'srv-3',
      title: 'Prescribed Information Failures',
      tagline: 'Statutory Notice & Certificate Omission',
      description: 'Landlords are legally required to provide official scheme information, contact details, dispute procedures, and deposit certificate within 30 days. Failure triggers the exact same 1x-3x penalty.',
      statKicker: 'Strict Technical Liability for Landlords',
    },
    {
      id: 'srv-4',
      title: 'Tenancy Renewal Multipliers',
      tagline: 'Superstrike vs Rodrigues Precedent',
      description: 'If your tenancy was renewed or became a periodic tenancy, each term counts as a separate deposit transaction under UK case law, potentially doubling or tripling your total compensation award.',
      statKicker: 'Separate Penalties Per Renewal Term',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'How much can I claim?',
      answer: 'Under Section 214 of the Housing Act 2004, the court can award between 1x and 3x the original deposit amount for each breach. For example, on a £1,200 deposit you could claim up to £3,600 in compensation per breach—plus the return of your deposit if it is still held.',
    },
    {
      id: 'faq-2',
      question: "What if I've moved out?",
      answer: 'You can still claim even if you have already moved out or even if your landlord returned your original deposit in full. Under the Limitation Act 1980, you have up to 6 years from the date the deposit should have been protected to make a claim.',
    },
    {
      id: 'faq-3',
      question: 'Will my landlord find out?',
      answer: 'Checking your eligibility and searching deposit protection schemes is 100% confidential. Your landlord is never contacted unless you review your results and formally instruct our solicitors to proceed with your claim.',
    },
    {
      id: 'faq-4',
      question: 'What does it cost?',
      answer: 'There are no upfront costs and no hidden fees. Your claim is handled on a genuine No Win, No Fee basis—if we do not win, you pay £0. If your claim succeeds, you keep at least 75% of the compensation recovered, with no separate upfront insurance charge.',
    },
    {
      id: 'faq-5',
      question: 'How long does it take?',
      answer: 'Our online eligibility check takes 60 seconds. Once your case is approved, formal scheme searches take a few days and most uncontested claims settle out of court within 6 to 12 weeks.',
    },
    {
      id: 'faq-6',
      question: 'What if my deposit was protected late?',
      answer: 'Your landlord must protect your deposit and issue the prescribed information certificate within 30 calendar days of receiving it. Protecting your deposit late—even a few days past the 30-day deadline—is still a strict legal breach that qualifies for 1x to 3x compensation.',
    },
  ],
  legalDisclaimer: 'Compensation is 1–3x the deposit per breach, decided by the court. Deposit Claim works alongside SRA-regulated solicitors in England and Wales on a No Win, No Fee basis.',
};

export interface PipedriveConfig {
  encryptedToken?: string;
  tokenMasked: string;
  iv?: string;
  tag?: string;
  companyDomain: string;
  stageId: string;
  pipelineId: string;
  autoSync: boolean;
  lastTestedAt?: string;
  lastTestStatus?: 'success' | 'failed' | 'idle';
  lastTestMessage?: string;
}

export interface AnalyticsData {
  totalVisitors: number;
  quizStarts: number;
  quizCompletions: number;
  inquirySubmissions: number;
  qualifiedLeadsCount: number;
  totalClaimPipelineValue: number;
  conversionRate: number;
  dailyTrends: Array<{
    date: string;
    visitors: number;
    leads: number;
    pipelineValue: number;
  }>;
  breachTypes: {
    unprotected: number;
    lateProtected: number;
    noPrescribedInfo: number;
    multipleRenewals: number;
  };
  deviceBreakdown: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  mfaEnabled: boolean;
  mfaSecret?: string;
  backupCodes: string[];
}

export interface AuthSession {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    mfaEnabled: boolean;
  };
  expiresAt: string;
}
