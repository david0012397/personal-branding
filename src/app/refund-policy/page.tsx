import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Refund & Batch Transfer Policy | Rashmi Kathpal Commerce Institute',
  description:
    'Clear policy on demo classes, fee refunds, and batch mode transfers at Rashmi Kathpal Commerce Institute, Jalandhar.',
  alternates: { canonical: '/refund-policy/' },
};

export default function RefundPolicyPage() {
  return (
    <section className="section section-paper">
      <div className="container-narrow" style={{ display: 'grid', gap: '1.5rem' }}>
        <h1>Refund &amp; Batch Transfer Policy</h1>
        <p style={{ color: 'var(--color-ink-muted)' }}>
          <span className="confirm-tag">[CONFIRM EXACT REFUND WINDOW &amp; TERMS WITH RASHMI BEFORE PUBLISH]</span>
        </p>

        <h2>1. Evaluate First via Free Demo</h2>
        <p>
          Every prospective student is encouraged to attend a free demo class (offline in Krishna Nagar, Jalandhar or live online) before paying batch tuition fees so teaching pace and fit are clear upfront.
        </p>

        <h2>2. Fee Refund &amp; Adjustment Guidelines [CONFIRM WITH RASHMI]</h2>
        <p>
          Insert your exact written tuition refund window here (for example: whether fees are refundable within X days of batch start after deducting study-material costs, or adjustable toward a subsequent attempt/batch). Do not publish unapproved fee promises.
        </p>

        <h2>3. Mode Transfer (Offline &harr; Live Online)</h2>
        <p>
          Students facing temporary travel, school exams, or health schedules may request temporary live-online switching subject to batch seat availability and prior notice to the institute office.
        </p>

        <h2>4. Contact for Fee or Policy Queries</h2>
        <p>
          Reach out directly on{' '}
          <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a> or email{' '}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> prior to enrolment for a written fee receipt and policy copy.
        </p>
      </div>
    </section>
  );
}
