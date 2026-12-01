'use client';

import React, { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Download, FileText } from 'lucide-react';
import { freeGuides } from '@/data/socialProof';
import { siteConfig } from '@/data/siteConfig';
import { useAccessibleFormValidation } from '@/hooks/useAccessibleFormValidation';
import { trackEvent } from '@/lib/analytics';

export function LeadMagnetSection() {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);

  const [selectedGuideId, setSelectedGuideId] = useState(freeGuides[0].id);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    if (String(data.get('company_website') || '').trim()) return;

    const guide = freeGuides.find((g) => g.id === selectedGuideId) || freeGuides[0];
    setSubmitting(true);

    const payload = {
      type: 'lead_magnet',
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      guideId: guide.id,
      guideTitle: guide.title,
      guideHref: guide.fileHref,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.forms.leadMagnetEndpoint) {
        await fetch(siteConfig.forms.leadMagnetEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('rk_last_submission', JSON.stringify(payload));
      }
      trackEvent('lead_magnet_submit', { guide: guide.id });
      router.push(`/thank-you/?type=guide&guide=${encodeURIComponent(guide.id)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border-strong)' }}>
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <span className="badge badge-gold">Free Study Guides (Save as PDF)</span>
            <h3>Download Rashmi Ma’am’s revision sheets</h3>
            <p style={{ color: 'var(--color-ink-muted)' }}>
              Pick the guide that fits your exam goal. Enter your name, WhatsApp number, or email to unlock instant download and study tips—zero spam.
            </p>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {freeGuides.map((g) => {
                const active = g.id === selectedGuideId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGuideId(g.id)}
                    aria-pressed={active}
                    style={{
                      textAlign: 'left',
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      border: active ? '2px solid var(--color-brand-blue)' : '1px solid var(--color-border)',
                      backgroundColor: active ? '#f0f6fb' : 'var(--color-ivory)',
                      cursor: 'pointer',
                      display: 'grid',
                      gap: '0.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                      <FileText size={16} aria-hidden="true" />
                      <span>{g.title}</span>
                    </div>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-teal-accessible)', fontWeight: 600 }}>{g.audience}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{g.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form
            ref={formRef}
            id="lead-magnet-form"
            className="form-stack"
            method="POST"
            action={siteConfig.forms.leadMagnetEndpoint || undefined}
            data-endpoint={siteConfig.forms.leadMagnetEndpoint || 'unconfigured'}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor={`${uid}-trap`}>Leave empty</label>
              <input id={`${uid}-trap`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="field">
              <label className="field-label" htmlFor={`${uid}-name`}>
                Your name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                className="field-control"
                autoComplete="name"
                required
                minLength={2}
                data-error={`${uid}-name-err`}
              />
              <div id={`${uid}-name-err`} className="error-msg">
                <AlertCircle size={15} aria-hidden="true" />
                <span>Please enter your name.</span>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor={`${uid}-phone`}>
                WhatsApp / Phone <span aria-hidden="true">*</span>
              </label>
              <span id={`${uid}-phone-hint`} className="field-hint">
                10-digit number for batch alerts (optional updates only).
              </span>
              <input
                id={`${uid}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                className="field-control"
                autoComplete="tel"
                required
                pattern="[0-9+\-\s()]{10,16}"
                aria-describedby={`${uid}-phone-hint`}
                data-error={`${uid}-phone-err`}
              />
              <div id={`${uid}-phone-err`} className="error-msg">
                <AlertCircle size={15} aria-hidden="true" />
                <span>Enter a valid 10–15 digit mobile number.</span>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor={`${uid}-email`}>
                Email address <span aria-hidden="true">*</span>
              </label>
              <span id={`${uid}-email-hint`} className="field-hint">
                Format: you@example.com
              </span>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                inputMode="email"
                className="field-control"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                aria-describedby={`${uid}-email-hint`}
                data-error={`${uid}-email-err`}
              />
              <div id={`${uid}-email-err`} className="error-msg">
                <AlertCircle size={15} aria-hidden="true" />
                <span>Enter a valid email address like you@example.com.</span>
              </div>
            </div>

            <button type="submit" className="btn btn-gold" disabled={submitting}>
              <Download size={17} aria-hidden="true" />
              <span>{submitting ? 'Unlocking guide...' : 'Unlock & open free guide'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
