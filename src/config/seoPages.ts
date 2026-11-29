// src/config/seoPages.ts
// ============================================================
// seoPages.ts — PER-PAGE SEO CONFIG
// ============================================================

import { SITE_CONFIG, SITE_URL, canonicalFor, OG_IMAGE } from './site';

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  noFollow?: boolean;
  applicationName?: string;
  themeColor?: string;
}

const DEFAULTS = {
  ogImage: OG_IMAGE,
  ogType: 'website' as const,
  twitterCard: 'summary_large_image' as const,
  noIndex: false,
  noFollow: false,
  applicationName: SITE_CONFIG.name,
  themeColor: SITE_CONFIG.themeColor,
};

export const SEO_PAGES: Record<string, SEOConfig> = {
  // ══════════════════════════════════════════════
  // HOME
  // ══════════════════════════════════════════════
  home: {
    title: 'Adin AI — Free CV Builder, Cover Letter & Career Assistant',
    description:
      'Adin AI is an AI-powered CV builder, cover letter generator and career assistant. Build professional, ATS-friendly CVs in minutes. Start for free.',
    keywords: [
      'free cv builder',
      'free cover letter generator',
      'free resume builder',
      'free career assistant',
      'ai cv builder',
      'ai resume builder',
      'free cv maker online',
      'ats cv builder',
      'professional cv builder free',
      'free cv builder pakistan',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // BLOG
  // ══════════════════════════════════════════════
  blog: {
    title: 'Career Tips, CV & Cover Letter Advice | Adin AI Blog',
    description:
      'Read the latest career tips, CV writing advice, cover letter guides, and AI insights to help you land your dream job in Pakistan.',
    keywords: [
      'career tips',
      'cv advice',
      'cover letter tips',
      'job search pakistan',
      'ai career',
      'adin ai blog',
      'resume tips',
    ].join(', '),
    canonicalUrl: canonicalFor('/blog'),
    ...DEFAULTS,
    ogType: 'website',
  },

  // ══════════════════════════════════════════════
  // TEMPLATES — CV
  // ══════════════════════════════════════════════
  templates: {
    title: 'Free CV Templates — Professional & ATS-Friendly',
    description:
      'Browse free professional CV templates: modern, classic, minimal, executive and ATS-friendly. Download instantly as PDF, PNG or TXT. Start for free.',
    keywords: [
      'free cv templates',
      'professional cv templates',
      'ats cv templates',
      'modern cv template free',
      'free resume templates',
      'cv format pakistan free',
      'best free cv template',
      'cv template pdf free download',
      'creative cv template free',
      'simple cv template free',
      'growing cv template library',
      'new cv templates 2026',
    ].join(', '),
    canonicalUrl: canonicalFor('/templates'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // TEMPLATES — COVER LETTER
  // ══════════════════════════════════════════════
  'cover-templates': {
    title: 'Free Cover Letter Templates — Professional Designs',
    description:
      'Choose from free professional cover letter templates: classic, modern, minimal, executive and creative. Generate and download instantly. Start for free.',
    keywords: [
      'free cover letter templates',
      'professional cover letter template',
      'cover letter format free',
      'ai cover letter generator',
      'free cover letter builder',
      'cover letter template pdf free',
      'modern cover letter template',
      'job application letter template free',
      'new cover letter templates 2026',
    ].join(', '),
    canonicalUrl: canonicalFor('/cover-templates'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // PUBLIC SEO LANDING — FREE CV BUILDER
  // ══════════════════════════════════════════════
  'free-cv-builder': {
    title: 'Free CV Builder Online — AI-Powered & ATS-Friendly',
    description:
      'Build an ATS-friendly CV online with Adin AI. Pick a template, get AI help with your summary and experience, and download as PDF, PNG or TXT. Free.',
    keywords: [
      'free cv builder',
      'cv builder online free',
      'ats friendly cv builder',
      'ai cv builder',
      'free cv maker online',
      'free cv builder pakistan',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/free-cv-builder'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // PUBLIC SEO LANDING — FREE COVER LETTER GENERATOR
  // ══════════════════════════════════════════════
  'free-cover-letter-generator': {
    title: 'Free Cover Letter Generator — AI-Powered & Tailored',
    description:
      'Generate a professional, tailored cover letter with Adin AI. Add your details and get an editable draft in seconds. Start for free.',
    keywords: [
      'free cover letter generator',
      'ai cover letter generator',
      'free cover letter writer',
      'professional cover letter generator',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/free-cover-letter-generator'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // PAKISTAN LANDING PAGES (/pk/...) — indexable, content in toolLandingContent.ts
  // ══════════════════════════════════════════════
  'pk/cv-format': {
    title: 'CV Format in Pakistan: Free Template & Guide | Adin AI',
    description:
      'CV format in Pakistan explained: what to include, how long it should be, and tips on photo and personal details. Build a free, professional CV with Adin AI.',
    keywords: [
      'cv format in pakistan',
      'cv format pakistan',
      'cv format for job in pakistan',
      'pakistani cv format',
      'cv template pakistan',
      'professional cv format',
      'cv format pdf',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/pk/cv-format'),
    ...DEFAULTS,
  },
  'pk/cv-for-fresh-graduates': {
    title: 'CV for Fresh Graduates in Pakistan — Free CV Maker | Adin AI',
    description:
      'Fresh graduate in Pakistan? Make a strong CV with no experience: education, FYP, internships and skills. Free fresher CV maker with no watermark.',
    keywords: [
      'cv for fresh graduates in pakistan',
      'fresher cv format pakistan',
      'cv for freshers',
      'cv with no experience',
      'fresh graduate cv sample',
      'student cv pakistan',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/pk/cv-for-fresh-graduates'),
    ...DEFAULTS,
  },
  'pk/job-application-letter': {
    title: 'Job Application Letter in Pakistan — Free Generator | Adin AI',
    description:
      'Job application letter format for Pakistan: subject line, structure and tips. Generate a free, editable draft in seconds with Adin AI.',
    keywords: [
      'job application letter in pakistan',
      'application letter for job',
      'job application letter format',
      'application letter sample',
      'application letter for job in pakistan',
      'free application letter generator',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/pk/job-application-letter'),
    ...DEFAULTS,
  },
  'pk/cover-letter-for-freshers': {
    title: 'Fresher Cover Letter in Pakistan — Free Generator | Adin AI',
    description:
      'No experience? Write a fresher cover letter for jobs and internships in Pakistan. Free AI generator with editable drafts and professional designs.',
    keywords: [
      'cover letter for freshers',
      'fresher cover letter',
      'cover letter for fresh graduate',
      'cover letter with no experience',
      'internship cover letter pakistan',
      'cover letter for internship',
      'adin ai',
    ].join(', '),
    canonicalUrl: canonicalFor('/pk/cover-letter-for-freshers'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // CV BUILDER (editor — NOT indexed: new visitors/Googlebot see the onboarding screen here;
  // the indexable page for this topic is /free-cv-builder)
  // ══════════════════════════════════════════════
  'cv-builder': {
    title: 'Free AI CV Builder — Create a Professional CV in Minutes',
    description:
      'Build a professional, ATS-friendly CV for free with Adin AI. AI-powered summaries, experience descriptions, and skills enhancement. Export as PDF, PNG, or TXT instantly.',
    keywords: [
      'free cv builder',
      'ai cv builder',
      'ats resume builder',
      'free resume builder online',
      'professional cv maker',
      'cv maker free download',
      'cv builder pakistan',
      'free cv maker online',
      'ai resume writer free',
    ].join(', '),
    canonicalUrl: canonicalFor('/cv-builder'),
    ...DEFAULTS,
    noIndex: true,
  },

  // ══════════════════════════════════════════════
  // COVER LETTER (editor — NOT indexed; the indexable page is /free-cover-letter-generator)
  // ══════════════════════════════════════════════
  'cover-letter': {
    title: 'Free AI Cover Letter Generator',
    description:
      'Generate a tailored, professional cover letter in seconds with Adin AI. Powered by advanced AI. Start for free.',
    keywords: [
      'free cover letter generator',
      'ai cover letter writer',
      'cover letter builder free',
      'professional cover letter generator',
    ].join(', '),
    canonicalUrl: canonicalFor('/cover-letter'),
    ...DEFAULTS,
    noIndex: true,
  },

  // ══════════════════════════════════════════════
  // MY DOCUMENTS (private user page — NOT indexed; also sent as X-Robots-Tag header via vercel.json)
  // ══════════════════════════════════════════════
  'my-documents': {
    title: 'My Documents',
    description: 'Your saved CVs and cover letters.',
    keywords: 'my documents, my cvs, my cover letters',
    canonicalUrl: canonicalFor('/my-documents'),
    ...DEFAULTS,
    noIndex: true,
  },

  // ══════════════════════════════════════════════
  // FEATURES
  // ══════════════════════════════════════════════
  features: {
    title: 'Features: AI CV Builder, Cover Letters & ATS | Adin AI',
    description:
      'Adin AI features: AI suggestions, live preview, click-to-edit, templates, PDF/PNG/TXT export, cover letters. Free. Coming next: Verified Skills.',
    keywords: [
      'adin ai features',
      'ai cv builder features',
      'ats friendly cv builder',
      'cv builder live preview',
      'free cv builder no watermark',
      'ai cover letter generator',
      'adin verified skills',
    ].join(', '),
    canonicalUrl: canonicalFor('/features'),
    ...DEFAULTS,
  },

  // ══════════════════════════════════════════════
  // FOUNDER (UPDATED: Vision + Skill Verified)
  // ══════════════════════════════════════════════
  founder: {
    title: 'About Adin AI & Its Founder — Kian Mercer',
    description:
      'Meet Kian Mercer, founder of Adin AI, an AI-powered career platform. Learn about our vision: from CV to career, with Skill Verified (coming soon).',
    keywords: [
      'about adin ai',
      'adin ai founder',
      'kian mercer',
      'adin ai team',
      'career ai founder',
      'free resume builder founder',
      'adin ai vision',
      'skill verified adin ai',
      'from cv to career',
    ].join(', '),
    canonicalUrl: canonicalFor('/founder'),
    ...DEFAULTS,
    ogType: 'website',
  },

  // ══════════════════════════════════════════════
  // APP-ONLY PAGES (never indexed)
  // ══════════════════════════════════════════════
  onboarding: {
    title: 'Welcome to Adin AI',
    description: 'Set up your Adin AI workspace.',
    keywords: 'adin ai',
    canonicalUrl: canonicalFor('/'),
    ...DEFAULTS,
    noIndex: true,
    noFollow: true,
  },
  // ══════════════════════════════════════════════
  // LOGIN / SIGN UP (public, indexable — people search "adin ai login" / "adin ai sign up")
  // ══════════════════════════════════════════════
  login: {
    title: 'Log in to Adin AI — Free CV Builder & Cover Letter Generator',
    description:
      'Log in to your Adin AI account to continue building ATS-friendly CVs and AI cover letters. New here? Create a free account in seconds.',
    keywords: 'adin ai login, adin ai sign in, adin ai account',
    canonicalUrl: canonicalFor('/login'),
    ...DEFAULTS,
  },
  signup: {
    title: 'Sign Up Free — Adin AI CV Builder & Cover Letter Generator',
    description:
      'Create your free Adin AI account. Build professional, ATS-friendly CVs and generate tailored cover letters with AI. No credit card needed.',
    keywords: 'adin ai sign up, create adin ai account, free cv builder account',
    canonicalUrl: canonicalFor('/signup'),
    ...DEFAULTS,
  },
  profile: {
    title: 'Profile',
    description: 'Your Adin AI profile.',
    keywords: 'adin ai profile',
    canonicalUrl: canonicalFor('/profile'),
    ...DEFAULTS,
    noIndex: true,
    noFollow: true,
  },
  settings: {
    title: 'Settings',
    description: 'Your Adin AI settings.',
    keywords: 'adin ai settings',
    canonicalUrl: canonicalFor('/settings'),
    ...DEFAULTS,
    noIndex: true,
    noFollow: true,
  },

  // ══════════════════════════════════════════════
  // PRIVACY POLICY
  // ══════════════════════════════════════════════
  'privacy-policy': {
    title: 'Privacy Policy',
    description:
      'Read Adin AI\'s Privacy Policy. Learn how we protect your data, what we collect, and how we keep your CVs and cover letters private and secure.',
    keywords: [
      'adin ai privacy policy',
      'privacy policy',
      'data protection',
    ].join(', '),
    canonicalUrl: canonicalFor('/privacy-policy'),
    ...DEFAULTS,
    ogType: 'website',
  },

  // ══════════════════════════════════════════════
  // TERMS OF SERVICE
  // ══════════════════════════════════════════════
  'terms-of-service': {
    title: 'Terms of Service',
    description:
      'Read the Terms of Service for Adin AI — an AI-powered CV builder, cover letter generator, and career assistant.',
    keywords: [
      'adin ai terms',
      'terms of service',
      'user agreement',
    ].join(', '),
    canonicalUrl: canonicalFor('/terms-of-service'),
    ...DEFAULTS,
    ogType: 'website',
  },

  // ══════════════════════════════════════════════
  // CONTACT
  // ══════════════════════════════════════════════
  contact: {
    title: 'Contact Us — Adin AI',
    description:
      'Have questions, feedback, or need support? Contact the Adin AI team — we typically respond within 24-48 hours.',
    keywords: [
      'contact adin ai',
      'adin ai support',
      'cv builder support',
      'career assistant contact',
    ].join(', '),
    canonicalUrl: canonicalFor('/contact'),
    ...DEFAULTS,
    ogType: 'website',
  },
};

// ─────────────────────────────────────────────
// HELPER — get config for a page key
// ─────────────────────────────────────────────
export const getSEOConfig = (pageKey: string): SEOConfig => {
  return SEO_PAGES[pageKey] ?? SEO_PAGES.home;
};

// ─────────────────────────────────────────────
// SITEMAP DATA — public, indexable pages only
// ─────────────────────────────────────────────
export const SITEMAP_PAGES = [
  { path: '/',                priority: '1.0',  changefreq: 'daily'   },
  { path: '/free-cv-builder', priority: '0.95', changefreq: 'monthly' },
  { path: '/free-cover-letter-generator', priority: '0.95', changefreq: 'monthly' },
  { path: '/pk/cv-format',    priority: '0.90', changefreq: 'monthly' },
  { path: '/pk/cv-for-fresh-graduates', priority: '0.90', changefreq: 'monthly' },
  { path: '/pk/job-application-letter', priority: '0.90', changefreq: 'monthly' },
  { path: '/pk/cover-letter-for-freshers', priority: '0.85', changefreq: 'monthly' },
  { path: '/templates',       priority: '0.95', changefreq: 'weekly'  },
  { path: '/cover-templates', priority: '0.95', changefreq: 'weekly'  },
  { path: '/blog',            priority: '0.90', changefreq: 'weekly'  },
  { path: '/features',        priority: '0.85', changefreq: 'monthly' },
  { path: '/founder',         priority: '0.70', changefreq: 'monthly' },
  { path: '/privacy-policy',  priority: '0.40', changefreq: 'monthly' },
  { path: '/terms-of-service',priority: '0.40', changefreq: 'monthly' },
  { path: '/contact',         priority: '0.60', changefreq: 'monthly' },
  { path: '/login',           priority: '0.50', changefreq: 'monthly' },
  { path: '/signup',          priority: '0.60', changefreq: 'monthly' },
] as const;

// ─────────────────────────────────────────────
// ROBOTS — disallowed paths (private)
// ─────────────────────────────────────────────
export const ROBOTS_DISALLOW = [
  '/settings',
  '/profile',
] as const;

export { SITE_URL, OG_IMAGE };