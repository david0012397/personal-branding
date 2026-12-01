import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Terms of Use | CA Rashmi Kathpal',
  description:
    'Terms of use, educational disclaimers, and non-affiliation notice for CA Rashmi Kathpal and Rashmi Kathpal Commerce Institute.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <section className="section section-paper">
      <div className="container-narrow" style={{ display: 'grid', gap: '1.5rem' }}>
        <h1>Terms of Use</h1>
        <p style={{ color: 'var(--color-ink-muted)' }}>
          Last updated: December 2026 <span className="confirm-tag">[CONFIRM JURISDICTION &amp; ENTITY DETAILS WITH RASHMI]</span>
        </p>

        <h2>1. Educational Purpose &amp; Syllabus Verification</h2>
        <p>
          Course outlines, study guides, formula handbooks, and blog articles on this website are provided for educational support. Students must always verify live examination rules, registration dates, and statutory amendments directly on the official websites of ICAI, CBSE, AICPA/NASBA, CPA Australia, CPA Canada, CFA Institute, or IMA.
        </p>

        <h2>2. No Guaranteed Outcomes</h2>
        <p>
          {siteConfig.compliance.resultsDisclaimer} Examination performance depends on each student’s independent preparation, attendance, test discipline, and examination execution.
        </p>

        <h2>3. Non-Affiliation</h2>
        <p>{siteConfig.compliance.nonAffiliationStatement}</p>

        <h2>4. Intellectual Property</h2>
        <p>
          Classroom notes, downloadable study handbooks, and article content authored by CA Rashmi Kathpal are intended for individual personal study and may not be republished or sold commercially without written permission.
        </p>
      </div>
    </section>
  );
}
