import type { Metadata } from 'next';
import { CheckCircle2, Clock, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { StudentWaitlistForm, TeacherApplicationForm } from '@/components/PlatformForms';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd, getFaqSchema } from '@/components/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: '1-to-1 Chapter Expert Platform (Waitlist & Teacher Applications) | CA Rashmi Kathpal',
  description:
    'Join the student waitlist or apply to teach on CA Rashmi Kathpal’s upcoming global 1-to-1 chapter expert platform for US CPA, CPA Australia, CPA Canada, CFA & US CMA.',
  alternates: { canonical: '/platform/' },
  openGraph: {
    title: '1-to-1 Chapter Expert Platform — Waitlist & Expert Applications',
    description:
      'One tough chapter. One focused hour. One verified master of that chapter across US CPA, CPA Australia, CPA Canada, CFA & US CMA.',
    url: '/platform/',
  },
};

const platformFaqs = [
  {
    question: 'Is the 1-to-1 marketplace live for instant booking today?',
    answer:
      'We are currently building the vetted chapter-expert roster and scheduling engine. Joining the waitlist today gives you early access as soon as your target exam cohort opens.',
  },
  {
    question: 'Why focus on single chapters instead of full-course video bundles?',
    answer:
      'Working professionals and repeat candidates rarely need 300 hours of basic lectures—they get stuck on specific dense chapters like Deferred Taxes, Consolidation, Leases, Fixed Income Derivatives, or Variance Analysis. One focused hour with a master of that exact chapter saves weeks.',
  },
  {
    question: 'Who can apply to teach on the platform?',
    answer:
      'Practicing or teaching Chartered Accountants, US CPAs, CPA Australia / CPA Canada members, CFA Charterholders, and US CMAs who want to teach 1–2 signature chapters they genuinely excel at.',
  },
];

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={getFaqSchema(platformFaqs)} />

      <section className="section section-navy" data-surface="navy">
        <div className="container">
          <div style={{ maxWidth: '48rem', display: 'grid', gap: '1.25rem' }}>
            <span className="section-kicker">Upcoming Global Platform · Pre-Launch Waitlist</span>
            <h1>
              Learn any single chapter <span style={{ whiteSpace: 'nowrap' }}>1-to-1</span> for one hour from the expert who mastered it
            </h1>
            <p className="section-lead" style={{ color: 'var(--color-on-navy-muted)' }}>
              Built by CA Rashmi Kathpal (CA, US CPA, CPA Australia) for candidates tackling <strong>US CPA, CPA Australia, CPA Canada, CFA, and US CMA</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href="#student-waitlist" className="btn btn-gold">
                <span>Join student waitlist</span>
              </a>
              <a href="#teach-on-platform" className="btn btn-outline">
                <span>Teach on the platform</span>
              </a>
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: '2.5rem' }}>
            <div style={{ backgroundColor: 'var(--color-navy-elevated)', border: '1px solid var(--color-on-navy-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'grid', gap: '0.5rem' }}>
              <Clock size={22} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)' }} />
              <h2 style={{ fontSize: '1.25rem' }}>1 Hour · 1 Chapter</h2>
              <p style={{ fontSize: '0.9375rem' }}>
                No bloated subscriptions. Pick the exact syllabus chapter slowing you down and tackle it live in 60 focused minutes.
              </p>
            </div>
            <div style={{ backgroundColor: 'var(--color-navy-elevated)', border: '1px solid var(--color-on-navy-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'grid', gap: '0.5rem' }}>
              <Users size={22} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)' }} />
              <h2 style={{ fontSize: '1.25rem' }}>Chapter-Specialized Experts</h2>
              <p style={{ fontSize: '0.9375rem' }}>
                Educators apply only for the 1–2 chapters they know cold from real practice and proven teaching clarity.
              </p>
            </div>
            <div style={{ backgroundColor: 'var(--color-navy-elevated)', border: '1px solid var(--color-on-navy-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'grid', gap: '0.5rem' }}>
              <GraduationCap size={22} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)' }} />
              <h2 style={{ fontSize: '1.25rem' }}>5 Global Credentials</h2>
              <p style={{ fontSize: '0.9375rem' }}>
                Covering US CPA, CPA Australia, CPA Canada, CFA, and US CMA with independent, practitioner-led instruction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="student-waitlist">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <span className="badge badge-teal">For Candidates &amp; Working Professionals</span>
              <h2>Join the Student Waitlist</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Tell us which global exam you are preparing for and the chapter giving you trouble. Early waitlist members receive priority onboarding and first-cohort session availability.
              </p>
              <ul style={{ display: 'grid', gap: '0.625rem', color: 'var(--color-ink)' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                  <span>Tell us your target exam &amp; toughest chapter so we prioritise matching vetted specialists.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                  <span>Optional direct 1-to-1 guidance with CA Rashmi Kathpal for US CPA &amp; CPA Australia while the marketplace prepares to open.</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <StudentWaitlistForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface" id="teach-on-platform">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <span className="badge badge-gold">For Qualified Finance &amp; Accounting Experts</span>
              <h2>Apply to Teach on the Platform</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                You do not need to record a 200-hour video course. If you hold an active CA, US CPA, CPA Australia, CPA Canada, CFA, or US CMA credential and teach one or two signature chapters exceptionally well, apply below.
              </p>
              <div className="card card-tint">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                  <ShieldCheck size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  <span>Independent Platform Notice</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                  {siteConfig.compliance.nonAffiliationStatement}
                </p>
              </div>
            </div>

            <div className="card">
              <TeacherApplicationForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container-narrow">
          <div className="section-header">
            <h2 id="platform-faq-heading">Platform Questions</h2>
          </div>
          <FaqAccordion items={platformFaqs} labelId="platform-faq-heading" />
        </div>
      </section>
    </>
  );
}
