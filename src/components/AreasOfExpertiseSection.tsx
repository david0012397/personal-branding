import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/* ==========================================================================
   Areas of Expertise Section — Starts
   Featured specialties: Climate Disclosure & Climate Reporting
   Supporting expertise: 8-card grid across climate, accounting & finance ops
   ========================================================================== */

interface FeaturedSpecialty {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  icon: React.ReactNode;
}

interface SupportingExpertise {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURED_SPECIALTIES: FeaturedSpecialty[] = [
  {
    id: 'climate-disclosure',
    badge: 'Specialty',
    title: 'Climate Disclosure',
    description:
      'Clear, compliant disclosures aligned with leading climate reporting frameworks.',
    ctaLabel: 'Talk to us',
    ctaHref: '/contact/#business-enquiry',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" />
        <path d="M8 14s1.5-4 6-4c0 4.5-4 6-6 6Z" />
        <path d="M8 16v-2" />
      </svg>
    ),
  },
  {
    id: 'climate-reporting',
    badge: 'Specialty',
    title: 'Climate Reporting',
    description:
      'Accurate, audit-ready climate and emissions reports your stakeholders can trust.',
    ctaLabel: 'Talk to us',
    ctaHref: '/contact/#business-enquiry',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
];

const SUPPORTING_EXPERTISE: SupportingExpertise[] = [
  {
    id: 'emissions-data',
    title: 'Emissions Data',
    description: 'Structured collection, validation, and tracking of emissions datasets.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 4 3 5-6" />
      </svg>
    ),
  },
  {
    id: 'sustainability-reporting',
    title: 'Sustainability Reporting',
    description: 'Cohesive sustainability reports grounded in verifiable operational data.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
        <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    id: 'assurance-prep',
    title: 'Assurance Prep',
    description: 'Audit-ready schedules, controls, and trails prepared for independent review.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description: 'Consistent, reconciled daily ledgers across your preferred software stack.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    id: 'client-accounting',
    title: 'Client Accounting',
    description: 'Dedicated end-to-end accounting execution tailored to client workflows.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line x1="8" x2="16" y1="6" y2="6" />
        <line x1="8" x2="16" y1="10" y2="10" />
        <line x1="8" x2="12" y1="14" y2="14" />
      </svg>
    ),
  },
  {
    id: 'virtual-cfo',
    title: 'Virtual CFO',
    description: 'Strategic financial leadership without the full-time cost.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
  },
  {
    id: 'finance-operations',
    title: 'Finance Operations',
    description: 'Streamlined payables, receivables, reconciliations, and month-end closes.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    ),
  },
  {
    id: 'accounting-legal-finance-ops',
    title: 'Accounting, Legal & Finance Operations',
    description: 'Integrated workflows bridging financial records, legal-practice tools, and compliance.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
  },
];

export function AreasOfExpertiseSection({
  surface = 'tint',
}: {
  surface?: 'paper' | 'surface' | 'tint';
}) {
  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  return (
    <section className={sectionClass} id="expertise" aria-labelledby="expertise-heading">
      <div className="container" style={{ display: 'grid', gap: '2rem' }}>
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
            <span className="section-kicker">Areas of Expertise</span>
            <span className="expertise-bridge-pill">
              Climate • Accounting • Finance • Assurance
            </span>
          </div>
          <h2 id="expertise-heading">Our Expertise</h2>
          <p className="section-lead">
            Specialists in climate disclosure and reporting, backed by strong accounting and finance operations.
          </p>
        </div>

        {/* Headline Specialties */}
        <div className="grid-2">
          {FEATURED_SPECIALTIES.map((item) => (
            <article key={item.id} className="card expertise-featured-card fade-enter">
              <div className="expertise-featured-head">
                <span className="badge badge-teal">{item.badge}</span>
                <span className="expertise-featured-icon">{item.icon}</span>
              </div>
              <h3 className="expertise-featured-title">{item.title}</h3>
              <p className="expertise-featured-desc">{item.description}</p>
              <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Link href={item.ctaHref} className="btn btn-primary">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting Expertise Grid */}
        <div className="grid-4">
          {SUPPORTING_EXPERTISE.map((item) => (
            <article key={item.id} className="card expertise-support-card fade-enter">
              <div className="expertise-support-icon">{item.icon}</div>
              <h3 className="expertise-support-title">{item.title}</h3>
              <p className="expertise-support-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Areas of Expertise Section — Ends
   ========================================================================== */
