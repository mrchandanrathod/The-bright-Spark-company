import type { BudgetOption, ServiceOption } from '../utils/inquiryValidation';

export interface ServiceItem {
  id: string;
  icon: string;
  title: ServiceOption;
  summary: string;
  deliverables: string[];
  startingPrice: string;
  recommendedBudget: BudgetOption;
}

export interface PortfolioPlaceholderItem {
  id: string;
  slotLabel: string;
  category: ServiceOption;
  title: string;
  ctaLabel: 'Live Website' | 'Watch Ad';
  placeholderNotice: string;
  scopeSummary: string;
  recommendedBudget: BudgetOption;
}

export interface PricingTierDetail {
  name: string;
  price: string;
  idealFor: string;
  highlights: string[];
  budgetOption: BudgetOption;
  recommended?: boolean;
}

export interface PricingCategory {
  id: string;
  service: ServiceOption;
  badge?: string;
  startingPrice: string;
  summary: string;
  ctaLabel: string;
  highlighted?: boolean;
  tiers: PricingTierDetail[];
}

export const MARQUEE_FEATURES = [
  { id: 'responsive', label: 'Responsive Design' },
  { id: 'seo', label: 'SEO Friendly' },
  { id: 'customizable', label: 'Fully Customizable' },
  { id: 'interactive', label: 'Interactive Experience' },
] as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-development',
    icon: 'language',
    title: 'Website Development',
    summary: 'High-craft responsive websites built for modern brands.',
    deliverables: [
      'Custom responsive design across mobile, tablet, and desktop',
      'Clean semantic HTML & technical SEO foundation',
      'Fast-loading architecture and lead-capture integration',
      'Direct WhatsApp, email, and inquiry workflow setup',
    ],
    startingPrice: 'From ₹9,999',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
  {
    id: 'website-redesign',
    icon: 'auto_awesome',
    title: 'Website Redesign',
    summary: 'Elevated visual & conversion overhauls.',
    deliverables: [
      'UI/UX visual refresh aligned with modern brand positioning',
      'Mobile responsiveness fixes and layout optimization',
      'Clearer calls to action and inquiry conversion flow',
      'Speed & metadata hygiene for 1–8+ key pages',
    ],
    startingPrice: 'From ₹3,999',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
  {
    id: 'crm-development',
    icon: 'hub',
    title: 'CRM Development',
    summary: 'Tailored customer & pipeline management systems.',
    deliverables: [
      'Custom lead tracking, pipeline stages, and follow-up views',
      'Role-based workflow tailored to your sales process',
      'Form & WhatsApp lead routing integration',
      'Scalable architecture for growing teams',
    ],
    startingPrice: 'From ₹19,999',
    recommendedBudget: '₹15,000 – ₹25,000',
  },
  {
    id: 'ad-video-creation',
    icon: 'movie',
    title: 'Ad Video Creation',
    summary: 'Luxury commercial & social video production.',
    deliverables: [
      'High-impact motion edits for Instagram, YouTube & Meta Ads',
      'Brand typography, pacing, and visual storytelling',
      'Aspect ratios formatted for Reels, Stories & widescreen',
      'Clear promotional call-to-action end cards',
    ],
    startingPrice: 'From ₹1,499',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
];

export const PORTFOLIO_PLACEHOLDERS: PortfolioPlaceholderItem[] = [
  {
    id: 'project-01',
    slotLabel: 'Project 01',
    category: 'Website Development',
    title: 'Featured Project 01',
    ctaLabel: 'Live Website',
    placeholderNotice:
      'Placeholder Slot — Real client showcase link and screenshots will appear here once published.',
    scopeSummary:
      'Reserved showcase slot for a bespoke Website Development engagement engineered for responsive speed and conversion clarity.',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
  {
    id: 'project-02',
    slotLabel: 'Project 02',
    category: 'Website Redesign',
    title: 'Featured Project 02',
    ctaLabel: 'Live Website',
    placeholderNotice:
      'Placeholder Slot — Real before/after redesign URL will be linked here once client launch assets are uploaded.',
    scopeSummary:
      'Reserved showcase slot for a Website Redesign project transforming outdated pages into an elevated brand experience.',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
  {
    id: 'project-03',
    slotLabel: 'Project 03',
    category: 'CRM Development',
    title: 'Featured Project 03',
    ctaLabel: 'Live Website',
    placeholderNotice:
      'Placeholder Slot — Real CRM case study preview will be linked here once approved for public display.',
    scopeSummary:
      'Reserved showcase slot for a tailored CRM Development build unifying customer records and pipeline tracking.',
    recommendedBudget: '₹15,000 – ₹25,000',
  },
  {
    id: 'project-04',
    slotLabel: 'Project 04',
    category: 'Ad Video Creation',
    title: 'Featured Project 04',
    ctaLabel: 'Watch Ad',
    placeholderNotice:
      'Placeholder Slot — Real commercial ad reel video will be embedded here once media assets are attached.',
    scopeSummary:
      'Reserved showcase slot for an Ad Video Creation campaign crafted for social reach and brand recall.',
    recommendedBudget: '₹5,000 – ₹15,000',
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'pricing-website-dev',
    service: 'Website Development',
    badge: 'Growth Recommended',
    startingPrice: 'From ₹9,999',
    summary: 'LAUNCH, GROWTH, SCALE & SIGNATURE tiers.',
    ctaLabel: 'See All Tiers',
    highlighted: true,
    tiers: [
      {
        name: 'LAUNCH',
        price: '₹9,999',
        idealFor: 'New businesses & personal brands launching a clean online presence',
        highlights: [
          'Responsive single-page or starter multi-section website',
          'WhatsApp & inquiry form integration',
          'Core on-page SEO metadata',
        ],
        budgetOption: '₹5,000 – ₹15,000',
      },
      {
        name: 'GROWTH',
        price: '₹15,999',
        idealFor: 'Growing companies focused on conversions and credibility',
        highlights: [
          'Multi-section custom UI architecture',
          'Google Sheets inquiry automation & WhatsApp routing',
          'Performance, mobile & technical SEO setup',
        ],
        budgetOption: '₹15,000 – ₹25,000',
        recommended: true,
      },
      {
        name: 'SCALE',
        price: '₹24,999',
        idealFor: 'Established teams needing advanced workflows & rich interactions',
        highlights: [
          'Extended pages, interactive showcases & animations',
          'Custom lead capture & analytics-ready structure',
          'Priority launch support',
        ],
        budgetOption: '₹15,000 – ₹25,000',
      },
      {
        name: 'SIGNATURE',
        price: '₹30,000+',
        idealFor: 'Bespoke flagship digital experiences tailored end-to-end',
        highlights: [
          'Fully custom visual direction & interactive engineering',
          'CRM / external workflow integrations',
          'Dedicated studio consultation',
        ],
        budgetOption: '₹25,000 – ₹30,000+',
      },
    ],
  },
  {
    id: 'pricing-redesign',
    service: 'Website Redesign',
    startingPrice: 'From ₹3,999',
    summary: 'REIMAGINE, REFRESH & TRANSFORM for 1–8 pages.',
    ctaLabel: 'See Pricing',
    tiers: [
      {
        name: 'REIMAGINE',
        price: '₹3,999',
        idealFor: '1–2 page visual lift and mobile responsiveness repair',
        highlights: [
          'Updated typography, spacing & hero impact',
          'Mobile layout fixes & CTA clarity',
        ],
        budgetOption: '₹5,000 – ₹15,000',
      },
      {
        name: 'REFRESH',
        price: '₹8,999',
        idealFor: '3–5 page modern UI overhaul for stronger lead generation',
        highlights: [
          'Complete visual redesign preserving existing content',
          'Inquiry form & WhatsApp conversion upgrades',
        ],
        budgetOption: '₹5,000 – ₹15,000',
        recommended: true,
      },
      {
        name: 'TRANSFORM',
        price: '₹16,999',
        idealFor: 'Up to 8 pages rebuilt for luxury positioning & speed',
        highlights: [
          'End-to-end UX restructuring & custom motion',
          'SEO metadata & performance optimization',
        ],
        budgetOption: '₹15,000 – ₹25,000',
      },
    ],
  },
  {
    id: 'pricing-crm',
    service: 'CRM Development',
    startingPrice: 'From ₹19,999',
    summary: 'LAUNCH CRM, GROWTH CRM & CUSTOM CRM.',
    ctaLabel: 'See Pricing',
    tiers: [
      {
        name: 'LAUNCH CRM',
        price: '₹19,999',
        idealFor: 'Small sales teams moving out of scattered spreadsheets',
        highlights: [
          'Lead capture pipeline & status tracking',
          'Follow-up reminders & structured contact records',
        ],
        budgetOption: '₹15,000 – ₹25,000',
      },
      {
        name: 'GROWTH CRM',
        price: '₹27,999',
        idealFor: 'Multi-member teams managing deals, notes & client stages',
        highlights: [
          'Custom pipeline stages & team access controls',
          'Website form & WhatsApp inquiry sync',
        ],
        budgetOption: '₹25,000 – ₹30,000+',
        recommended: true,
      },
      {
        name: 'CUSTOM CRM',
        price: 'Custom Quote',
        idealFor: 'Organizations with specialized operational workflows',
        highlights: [
          'Tailored architecture, automations & integrations',
          'Scoped directly with studio leadership',
        ],
        budgetOption: 'Custom Quotation',
      },
    ],
  },
  {
    id: 'pricing-ad-video',
    service: 'Ad Video Creation',
    startingPrice: 'From ₹1,499',
    summary: 'MOTION START, MOTION PLUS & MOTION SIGNATURE.',
    ctaLabel: 'See Pricing',
    tiers: [
      {
        name: 'MOTION START',
        price: '₹1,499',
        idealFor: 'Crisp single-format promo reel or product announcement',
        highlights: [
          '15–30s vertical or square social edit',
          'Brand colors, clean typography & CTA frame',
        ],
        budgetOption: '₹5,000 – ₹15,000',
      },
      {
        name: 'MOTION PLUS',
        price: '₹4,999',
        idealFor: 'Multi-scene brand or offer ad engineered for paid campaigns',
        highlights: [
          '30–45s high-craft commercial pacing',
          'Hook variations & vertical + widescreen exports',
        ],
        budgetOption: '₹5,000 – ₹15,000',
        recommended: true,
      },
      {
        name: 'MOTION SIGNATURE',
        price: '₹9,999',
        idealFor: 'Full campaign video suite with custom motion direction',
        highlights: [
          'Flagship commercial edit + social cutdowns',
          'Tailored storyboard & luxury visual finishing',
        ],
        budgetOption: '₹5,000 – ₹15,000',
      },
    ],
  },
];
