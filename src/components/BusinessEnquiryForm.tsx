'use client';

import React, { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import { useAccessibleFormValidation } from '@/hooks/useAccessibleFormValidation';
import { trackEvent } from '@/lib/analytics';

interface BusinessEnquiryFormProps {
  formId?: string;
  source?: string;
  onSubmitted?: () => void;
}

const SERVICE_OPTIONS = [
  'Climate & Sustainability',
  'US CPA / US GAAP Bookkeeping & Reporting',
  'Canadian Accounting & Firm Support',
  'CPA Australia / IFRS Reporting',
  'Indian CA Practice, Audit, GST & Tax',
  'Dedicated Offshore Accounting Team Support',
  'Executive Consultation / Other',
];

const SOFTWARE_OPTIONS = [
  'QuickBooks',
  'Catpro',
  'Tally',
  'Marg',
  'Busy',
  'Xero / Other',
];

export function BusinessEnquiryForm({
  formId = 'business-enquiry-form',
  source = 'business_page_form',
  onSubmitted,
}: BusinessEnquiryFormProps) {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);

  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.querySelector<HTMLElement>(':invalid')?.focus();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    if (String(data.get('website_hp') || '').trim()) return;

    setSubmitting(true);
    const payload = {
      type: 'business_enquiry',
      source,
      name: String(data.get('name') || '').trim(),
      company: String(data.get('company') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      country: String(data.get('country') || '').trim(),
      service: String(data.get('service') || '').trim(),
      software: String(data.get('software') || '').trim(),
      scope: String(data.get('scope') || '').trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.forms.businessEndpoint) {
        await fetch(siteConfig.forms.businessEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('rk_last_submission', JSON.stringify(payload));
      }
      trackEvent('business_enquiry_submit', {
        service: payload.service,
        country: payload.country,
        source,
      });
      onSubmitted?.();
      router.push(`/thank-you/?type=business&course=${encodeURIComponent(payload.service)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      id={formId}
      className="form-stack"
      method="POST"
      action={siteConfig.forms.businessEndpoint || undefined}
      data-endpoint={siteConfig.forms.businessEndpoint || 'unconfigured'}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-hp`}>Leave blank</label>
        <input id={`${uid}-hp`} name="website_hp" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-name`}>
            Your full name &amp; role <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            className="field-control"
            autoComplete="name"
            required
            minLength={2}
            placeholder="e.g. Sarah Jenkins, CFO"
            data-error={`${uid}-name-err`}
          />
          <div id={`${uid}-name-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your name.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-company`}>
            Company or accounting firm <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            className="field-control"
            autoComplete="organization"
            required
            minLength={2}
            data-error={`${uid}-company-err`}
          />
          <div id={`${uid}-company-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your company or firm name.</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-email`}>
            Business email <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-email-hint`} className="field-hint">
            Format: name@company.com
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
            <span>Enter a valid business email address.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-phone`}>
            Phone / WhatsApp (with country code) <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            className="field-control"
            autoComplete="tel"
            required
            pattern="[0-9+\-\s()]{8,20}"
            data-error={`${uid}-phone-err`}
          />
          <div id={`${uid}-phone-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid phone or WhatsApp number.</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-country`}>
            Country / Jurisdiction <span aria-hidden="true">*</span>
          </label>
          <select id={`${uid}-country`} name="country" className="field-control" required defaultValue="Canada">
            <option value="Canada">Canada</option>
            <option value="United States">United States</option>
            <option value="Australia">Australia</option>
            <option value="India">India</option>
            <option value="United Kingdom / Europe">United Kingdom / Europe</option>
            <option value="UAE / Middle East">UAE / Middle East</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-software`}>
            Primary accounting software
          </label>
          <select id={`${uid}-software`} name="software" className="field-control" defaultValue="QuickBooks">
            {SOFTWARE_OPTIONS.map((sw) => (
              <option key={sw} value={sw}>
                {sw}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-service`}>
          CA / CPA / Accounting work needed <span aria-hidden="true">*</span>
        </label>
        <select
          id={`${uid}-service`}
          name="service"
          className="field-control"
          value={service}
          onChange={(e) => setService(e.target.value)}
          required
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-scope`}>
          Project scope, reporting frequency &amp; timeline <span aria-hidden="true">*</span>
        </label>
        <span id={`${uid}-scope-hint`} className="field-hint">
          Share monthly transaction volume, standards (US GAAP / IFRS / Canadian / Indian), or audit deadlines.
        </span>
        <textarea
          id={`${uid}-scope`}
          name="scope"
          className="field-control"
          required
          aria-describedby={`${uid}-scope-hint`}
          data-error={`${uid}-scope-err`}
        />
        <div id={`${uid}-scope-err`} className="error-msg">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Please briefly describe your accounting or advisory requirements.</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <span>{submitting ? 'Submitting...' : 'Request business consultation'}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>

        <a
          href={buildWhatsAppUrl(`Hello CA Rashmi Kathpal, our business would like to discuss ${service}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          onClick={() => trackEvent('whatsapp_click', { location: source, service })}
        >
          Or connect on WhatsApp
        </a>
      </div>
    </form>
  );
}
