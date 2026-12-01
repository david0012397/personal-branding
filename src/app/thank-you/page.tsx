import React from 'react';
import type { Metadata } from 'next';
import { ThankYouClient } from '@/components/ThankYouClient';

export const metadata: Metadata = {
  title: 'Thank You — Confirmation & Next Steps | CA Rashmi Kathpal',
  description: 'Confirmation of your course enquiry, free demo request, study guide download, or platform application.',
  alternates: { canonical: '/thank-you/' },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="section section-paper">
      <div className="container-narrow">
        <ThankYouClient />
      </div>
    </section>
  );
}
