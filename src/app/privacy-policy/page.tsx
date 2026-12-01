import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy | CA Rashmi Kathpal & Rashmi Kathpal Commerce Institute',
  description:
    'How Rashmi Kathpal Commerce Institute handles student/parent enquiry details, study guide downloads, and written student result consent.',
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section section-paper">
      <div className="container-narrow" style={{ display: 'grid', gap: '1.5rem' }}>
        <h1>Privacy Policy</h1>
        <p style={{ color: 'var(--color-ink-muted)' }}>
          Last updated: December 2026 <span className="confirm-tag">[CONFIRM LEGAL ENTITY DETAILS WITH RASHMI]</span>
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          When you submit a course enquiry, book a free demo class, download a free study guide, join the 1-to-1 platform waitlist, or apply to teach on the platform, we collect only the details you voluntarily provide—such as your name, phone/WhatsApp number, email address, city, class/exam level, and optional study notes.
        </p>

        <h2>2. How We Use Your Details</h2>
        <p>
          We use your contact details solely to share batch timings, demo links, requested study materials, or follow-up counselling regarding CA Foundation, CA Intermediate, Class 11–12 Commerce, or the upcoming 1-to-1 platform. We do not sell or rent student or parent contact data to third-party telemarketers.
        </p>

        <h2>3. Student Results &amp; Testimonials Consent</h2>
        <p>
          Student photographs, marks, exam attempts, and testimonials are published on this website only after obtaining explicit written consent from the student (and parent/guardian where the student is a minor).
        </p>

        <h2>4. Analytics &amp; Contact for Deletion</h2>
        <p>
          This website may use Google Analytics (GA4) only when enabled with a valid measurement ID to understand aggregated page visits and button clicks without capturing sensitive personal data in event labels. To update or delete your contact details, email{' '}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or call{' '}
          <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
