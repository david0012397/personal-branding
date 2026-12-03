'use client';

import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import { useBookingModal } from './BookingProvider';
import { trackEvent } from '@/lib/analytics';

export function MobileStickyBar() {
  const { openBusinessModal } = useBookingModal();

  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <a
        href={siteConfig.contact.phoneHref}
        className="mobile-bar-btn"
        style={{
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-navy)',
          borderColor: 'var(--color-border-strong)',
        }}
        onClick={() => trackEvent('call_click', { location: 'mobile_sticky_bar' })}
      >
        <Phone size={16} aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={buildWhatsAppUrl("Hello CA Rashmi Kathpal, we'd like to discuss CA / CPA accounting work.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar-btn"
        style={{
          backgroundColor: 'var(--color-teal-accessible)',
          color: 'var(--color-surface)',
        }}
        onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky_bar' })}
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        className="mobile-bar-btn"
        style={{
          backgroundColor: 'var(--color-navy)',
          color: 'var(--color-on-navy)',
        }}
        onClick={() => openBusinessModal()}
      >
        <CalendarCheck size={16} aria-hidden="true" />
        <span>Consult</span>
      </button>
    </div>
  );
}
