import type { Metadata } from 'next';
import { CoursesHubClient } from '@/components/CoursesHubClient';
import { StudentsSection } from '@/components/StudentsSection';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'All Courses — CA Foundation, CA Inter & Class 11–12 Coaching | CA Rashmi Kathpal',
  description:
    'Browse CA Foundation, CA Intermediate, CA Final scheme overview, CBSE Class 11 & 12 Commerce (Accountancy, Economics, Business Studies), and US CPA / CPA Australia mentoring.',
  alternates: { canonical: '/courses/' },
  openGraph: {
    title: 'Courses at Rashmi Kathpal Commerce Institute',
    description:
      'CA Foundation (4 papers), CA Intermediate (6 papers), Class 11–12 CBSE Accountancy, Economics & Business Studies in Jalandhar & online.',
    url: '/courses/',
  },
};

export default function CoursesPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Courses Hub</span>
            <h1>Accountancy, CA &amp; Global Finance Courses</h1>
            <p className="section-lead">
              Offline classes in Krishna Nagar, Jalandhar and interactive online batches. Select any course to inspect its updated ICAI New Scheme or CBSE syllabus, outcomes, and enquiry form.
            </p>
          </div>
          <CoursesHubClient />
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <h2>Current ICAI Scheme Structure at a Glance</h2>
            <p className="section-lead">
              <span className="confirm-tag">[VERIFY ON ICAI SITE]</span> Summary of the current ICAI New Scheme of Education and Training across Foundation, Intermediate, and Final.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Level</th>
                  <th scope="col">Structure</th>
                  <th scope="col">Papers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 700, color: 'var(--color-navy)' }}>CA Foundation</td>
                  <td style={{ whiteSpace: 'nowrap' }}>4 Papers</td>
                  <td>
                    Paper 1: Accounting · Paper 2: Business Laws · Paper 3: Quantitative Aptitude (Business Mathematics, Logical Reasoning &amp; Statistics) · Paper 4: Business Economics
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, color: 'var(--color-navy)' }}>CA Intermediate</td>
                  <td style={{ whiteSpace: 'nowrap' }}>6 Papers in 2 Groups</td>
                  <td>
                    Group I: Advanced Accounting, Corporate &amp; Other Laws, Taxation (Income-tax &amp; GST) · Group II: Cost &amp; Management Accounting, Auditing &amp; Ethics, Financial Management &amp; Strategic Management
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, color: 'var(--color-navy)' }}>CA Final</td>
                  <td style={{ whiteSpace: 'nowrap' }}>6 Papers in 2 Groups</td>
                  <td>
                    Group I: Financial Reporting, Advanced Financial Management, Advanced Auditing, Assurance &amp; Professional Ethics · Group II: Direct Tax Laws &amp; International Taxation, Indirect Tax Laws, Integrated Business Solutions (Multidisciplinary Case Study)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
            {siteConfig.compliance.nonAffiliationStatement}
          </p>
        </div>
      </section>

      <StudentsSection surface="tint" />
    </>
  );
}
