import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { resultSlots } from '@/data/socialProof';
import { siteConfig } from '@/data/siteConfig';
import { TestimonialsShowcase } from '@/components/HomeClientSections';
import { StudentsSection } from '@/components/StudentsSection';

export const metadata: Metadata = {
  title: 'Verified Results & Student Reviews | CA Rashmi Kathpal',
  description:
    'Verified student results policy and course-tagged reviews for CA Foundation, CA Intermediate, and CBSE Class 11–12 Accountancy in Jalandhar. Results are individual; outcomes vary.',
  alternates: { canonical: '/results/' },
  openGraph: {
    title: 'Verified Results & Reviews — CA Rashmi Kathpal',
    description:
      'Every result published only with exam, year, attempt, and written student consent.',
    url: '/results/',
  },
};

export default function ResultsPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>Evidence Over Hype</span>
            </span>
            <h1>Verified Results &amp; Student Feedback</h1>
            <p className="section-lead">
              We never make blanket pass claims, promise ranks, or use exaggerated superlatives. Every published student result includes the specific exam, year, attempt, and signed student consent.
            </p>
          </div>

          <div
            className="card card-tint"
            style={{ marginBottom: '2rem', borderColor: 'var(--color-warning-border)' }}
          >
            <strong style={{ color: 'var(--color-navy)' }}>Verification &amp; Publishing Standard</strong>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
              The slots below are structured templates awaiting Rashmi’s verified student scorecards and written consent forms before going live. <strong>{siteConfig.compliance.resultsDisclaimer}</strong>
            </p>
          </div>

          <div className="grid-2">
            {resultSlots.map((slot) => (
              <article key={slot.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-teal">{slot.exam}</span>
                  <span className="confirm-tag">[CONFIRM WITH RASHMI]</span>
                </div>
                <h2 style={{ fontSize: '1.25rem' }}>{slot.studentLabel}</h2>
                <p style={{ color: 'var(--color-ink)' }}>{slot.highlight}</p>
                <dl style={{ margin: 0, display: 'grid', gap: '0.35rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                  <div><dt style={{ display: 'inline', fontWeight: 700 }}>Exam: </dt><dd style={{ display: 'inline', margin: 0 }}>{slot.exam}</dd></div>
                  <div><dt style={{ display: 'inline', fontWeight: 700 }}>Year: </dt><dd style={{ display: 'inline', margin: 0 }}>{slot.year}</dd></div>
                  <div><dt style={{ display: 'inline', fontWeight: 700 }}>Attempt: </dt><dd style={{ display: 'inline', margin: 0 }}>{slot.attempt}</dd></div>
                  <div><dt style={{ display: 'inline', fontWeight: 700 }}>Consent Status: </dt><dd style={{ display: 'inline', margin: 0 }}>{slot.consentNote}</dd></div>
                </dl>
              </article>
            ))}
          </div>

          <p style={{ marginTop: '1.5rem', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-navy)' }}>
            {siteConfig.compliance.resultsDisclaimer}
          </p>
        </div>
      </section>

      <StudentsSection surface="tint" />

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <h2>Text, Video &amp; Google Reviews by Course</h2>
            <p className="section-lead">
              Filter testimonials by CA Foundation, CA Intermediate, Class 12 CBSE, or Class 11 CBSE.
            </p>
          </div>
          <TestimonialsShowcase />
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact/" className="btn btn-primary">
              <span>Attend a free demo class to evaluate yourself</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
