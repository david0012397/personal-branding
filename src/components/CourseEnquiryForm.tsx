'use client';

import React, { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import { useAccessibleFormValidation } from '@/hooks/useAccessibleFormValidation';
import { trackEvent } from '@/lib/analytics';

interface CourseEnquiryFormProps {
  formId?: string;
  initialCourse?: string;
  submitLabel?: string;
  source?: string;
  onSubmitted?: () => void;
}

const COURSE_OPTIONS = [
  'CA Foundation',
  'CA Intermediate',
  'CA Final Mentoring',
  'Class 11 CBSE (Accounts / Eco / BSt)',
  'Class 12 CBSE (Accounts / Eco / BSt)',
  'US CPA / CPA Australia Mentoring',
];

export function CourseEnquiryForm({
  formId = 'course-enquiry-form',
  initialCourse = 'CA Foundation',
  submitLabel = 'Submit enquiry & book demo',
  source = 'page_form',
  onSubmitted,
}: CourseEnquiryFormProps) {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);

  const [course, setCourse] = useState(initialCourse);
  const [submitting, setSubmitting] = useState(false);

  // Sync default course when modal re-opens for a specific course
  React.useEffect(() => {
    setCourse(initialCourse);
  }, [initialCourse]);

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
    // Honeypot check
    if (String(data.get('website_url') || '').trim()) {
      return;
    }

    setSubmitting(true);
    const payload = {
      type: 'course_enquiry',
      source,
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      course: String(data.get('course') || '').trim(),
      level: String(data.get('level') || '').trim(),
      city: String(data.get('city') || '').trim(),
      mode: String(data.get('mode') || '').trim(),
      notes: String(data.get('notes') || '').trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.forms.enquiryEndpoint) {
        await fetch(siteConfig.forms.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('rk_last_submission', JSON.stringify(payload));
      }
      trackEvent('enquiry_form_submit', {
        course: payload.course,
        mode: payload.mode,
        source,
      });
      onSubmitted?.();
      router.push(`/thank-you/?type=enquiry&course=${encodeURIComponent(payload.course)}`);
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
      action={siteConfig.forms.enquiryEndpoint || undefined}
      data-endpoint={siteConfig.forms.enquiryEndpoint || 'unconfigured'}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Honeypot for spam protection (hidden from assistive tech & keyboard users) */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field blank</label>
        <input id={`${uid}-website`} name="website_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-name`}>
            Student or parent full name <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-name-hint`} className="field-hint">
            Use the student’s or parent’s full name.
          </span>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            className="field-control"
            autoComplete="name"
            required
            minLength={2}
            enterKeyHint="next"
            aria-describedby={`${uid}-name-hint`}
            data-error={`${uid}-name-err`}
          />
          <div id={`${uid}-name-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your full name (at least 2 characters).</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-phone`}>
            Phone / WhatsApp number <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-phone-hint`} className="field-hint">
            10-digit mobile or WhatsApp number (e.g. 9876543210).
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
            enterKeyHint="next"
            aria-describedby={`${uid}-phone-hint`}
            data-error={`${uid}-phone-err`}
          />
          <div id={`${uid}-phone-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid 10–15 digit phone or WhatsApp number.</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-course`}>
            Course interested in <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${uid}-course`}
            name="course"
            className="field-control"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
            data-error={`${uid}-course-err`}
          >
            {COURSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div id={`${uid}-course-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please choose a course.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-level`}>
            Current class or exam attempt <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-level-hint`} className="field-hint">
            Example: Class 12 Commerce, CA Inter Group I, B.Com graduate.
          </span>
          <input
            id={`${uid}-level`}
            name="level"
            type="text"
            className="field-control"
            required
            enterKeyHint="next"
            aria-describedby={`${uid}-level-hint`}
            data-error={`${uid}-level-err`}
          />
          <div id={`${uid}-level-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please share your current class, college year, or exam attempt.</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-city`}>
            City / Town <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-city`}
            name="city"
            type="text"
            className="field-control"
            autoComplete="address-level2"
            required
            enterKeyHint="next"
            data-error={`${uid}-city-err`}
          />
          <div id={`${uid}-city-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your city (e.g. Jalandhar, Ludhiana, Chandigarh).</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-mode`}>
            Preferred class mode
          </label>
          <select id={`${uid}-mode`} name="mode" className="field-control" defaultValue="Offline (Krishna Nagar, Jalandhar)">
            <option value="Offline (Krishna Nagar, Jalandhar)">Offline (Krishna Nagar, Jalandhar)</option>
            <option value="Live Online">Live Online</option>
            <option value="Not sure yet — suggest best fit">Not sure yet — suggest best fit</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-notes`}>
          Questions or preferred demo timing (optional)
        </label>
        <textarea
          id={`${uid}-notes`}
          name="notes"
          className="field-control"
          enterKeyHint="done"
          placeholder="Mention school/college timing or specific chapters you want help with"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <span>{submitting ? 'Submitting...' : submitLabel}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        <a
          href={buildWhatsAppUrl(`Namaste Rashmi Ma'am, I would like to enquire about ${course} classes.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          onClick={() => trackEvent('whatsapp_click', { location: source, course })}
        >
          Or message directly on WhatsApp
        </a>
      </div>

      {!siteConfig.forms.enquiryEndpoint && (
        <p className="field-hint">
          Note: Direct webhook endpoint is not yet connected in preview—submitting opens your confirmation summary with a one-click WhatsApp handoff.
        </p>
      )}
    </form>
  );
}
