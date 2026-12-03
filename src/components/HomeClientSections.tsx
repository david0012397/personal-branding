'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageCircle, PlayCircle, Quote, Star } from 'lucide-react';
import { useBookingModal } from './BookingProvider';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import { testimonialSlots } from '@/data/socialProof';
import { trackEvent } from '@/lib/analytics';

export function HeroButtons() {
  const { openBusinessModal } = useBookingModal();

  return (
    <div className="hero-actions">
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => openBusinessModal()}
      >
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Request business consultation</span>
      </button>

      <a
        href={buildWhatsAppUrl("Hello CA Rashmi Kathpal, our business would like to discuss CA / CPA accounting or advisory support.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
        onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}

export function TestimonialsShowcase() {
  const [filter, setFilter] = useState<string>('All');
  const filters = ['All', 'CA Foundation', 'CA Intermediate', 'Class 12 CBSE', 'Class 11 CBSE'];

  const visible =
    filter === 'All'
      ? testimonialSlots
      : testimonialSlots.filter((item) => item.course === filter);

  return (
    <div>
      <div className="filter-bar" role="group" aria-label="Filter student reviews by course">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="filter-pill"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {visible.map((item) => (
          <article key={item.id} className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
              <span className="badge badge-blue">{item.course}</span>
              <span className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {item.format === 'Video' && <PlayCircle size={14} aria-hidden="true" />}
                {item.format === 'Google Review' && <Star size={14} aria-hidden="true" />}
                {item.format === 'Text' && <Quote size={14} aria-hidden="true" />}
                <span>{item.format}</span>
              </span>
            </div>

            <blockquote style={{ margin: 0, color: 'var(--color-ink)', fontSize: '0.96875rem', lineHeight: 1.6 }}>
              {item.quote}
            </blockquote>

            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.875rem' }}>
              <strong style={{ color: 'var(--color-navy)' }}>{item.authorLabel}</strong>
              {!item.confirmed && <span className="confirm-tag">[CONFIRM WITH RASHMI]</span>}
            </div>
          </article>
        ))}
      </div>

      <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
        {siteConfig.compliance.resultsDisclaimer} Only reviews with verified exam/course attribution and permission are published here.
      </p>
    </div>
  );
}

export function FinalCtaButtons() {
  const { openBusinessModal } = useBookingModal();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      <button
        type="button"
        className="btn btn-gold"
        onClick={() => openBusinessModal()}
      >
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Request consultation</span>
      </button>

      <a
        href={buildWhatsAppUrl("Hello CA Rashmi Kathpal, we'd like to discuss CA / CPA accounting or advisory work.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
        onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp +91 96462 00266</span>
      </a>

      <Link href="/contact/" className="btn btn-outline">
        <span>Visit Contact Page</span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}
