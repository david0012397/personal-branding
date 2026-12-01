'use client';

import React, { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useAccessibleFormValidation } from '@/hooks/useAccessibleFormValidation';
import { trackEvent } from '@/lib/analytics';

const PLATFORM_EXAMS = ['US CPA', 'CPA Australia', 'CPA Canada', 'CFA', 'US CMA'];

export function StudentWaitlistForm() {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);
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
    if (String(data.get('honeypot') || '').trim()) return;

    setSubmitting(true);
    const payload = {
      type: 'platform_waitlist',
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      exam: String(data.get('exam') || '').trim(),
      chapterNeed: String(data.get('chapterNeed') || '').trim(),
      city: String(data.get('city') || '').trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.forms.waitlistEndpoint) {
        await fetch(siteConfig.forms.waitlistEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('rk_last_submission', JSON.stringify(payload));
      }
      trackEvent('waitlist_submit', { exam: payload.exam });
      router.push(`/thank-you/?type=waitlist&course=${encodeURIComponent(payload.exam)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      id="student-waitlist-form"
      className="form-stack"
      method="POST"
      action={siteConfig.forms.waitlistEndpoint || undefined}
      data-endpoint={siteConfig.forms.waitlistEndpoint || 'unconfigured'}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-hp`}>Leave blank</label>
        <input id={`${uid}-hp`} name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-name`}>
          Full name <span aria-hidden="true">*</span>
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
          <span>Please enter your full name.</span>
        </div>
      </div>

      <div className="form-row-2">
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
            <span>Enter a valid email address.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-phone`}>
            WhatsApp / Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            className="field-control"
            autoComplete="tel"
            required
            pattern="[0-9+\-\s()]{8,18}"
            data-error={`${uid}-phone-err`}
          />
          <div id={`${uid}-phone-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid phone number (with country code if outside India).</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-exam`}>
            Target global exam <span aria-hidden="true">*</span>
          </label>
          <select id={`${uid}-exam`} name="exam" className="field-control" required defaultValue="US CPA">
            {PLATFORM_EXAMS.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-city`}>
            City / Country <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-city`}
            name="city"
            type="text"
            className="field-control"
            autoComplete="address-level2"
            required
            data-error={`${uid}-city-err`}
          />
          <div id={`${uid}-city-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your city or country.</span>
          </div>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-chapter`}>
          Which specific chapter or topic feels hardest right now? <span aria-hidden="true">*</span>
        </label>
        <span id={`${uid}-chapter-hint`} className="field-hint">
          Example: Deferred Taxes (FAR), Consolidation, Derivative Valuation (CFA), or Variance Analysis.
        </span>
        <textarea
          id={`${uid}-chapter`}
          name="chapterNeed"
          className="field-control"
          required
          aria-describedby={`${uid}-chapter-hint`}
          data-error={`${uid}-chapter-err`}
        />
        <div id={`${uid}-chapter-err`} className="error-msg">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Please tell us at least one chapter or topic you want 1-to-1 help with.</span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        <span>{submitting ? 'Joining waitlist...' : 'Join student waitlist'}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}

export function TeacherApplicationForm() {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);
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
    if (String(data.get('honeypot_teacher') || '').trim()) return;

    setSubmitting(true);
    const payload = {
      type: 'teacher_application',
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      credential: String(data.get('credential') || '').trim(),
      exam: String(data.get('exam') || '').trim(),
      signatureChapters: String(data.get('signatureChapters') || '').trim(),
      experienceYears: String(data.get('experienceYears') || '').trim(),
      linkedinUrl: String(data.get('linkedinUrl') || '').trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.forms.teacherApplyEndpoint) {
        await fetch(siteConfig.forms.teacherApplyEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('rk_last_submission', JSON.stringify(payload));
      }
      trackEvent('teacher_apply_submit', { exam: payload.exam });
      router.push(`/thank-you/?type=teacher&course=${encodeURIComponent(payload.exam)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      id="teacher-application-form"
      className="form-stack"
      method="POST"
      action={siteConfig.forms.teacherApplyEndpoint || undefined}
      data-endpoint={siteConfig.forms.teacherApplyEndpoint || 'unconfigured'}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-hpt`}>Leave blank</label>
        <input id={`${uid}-hpt`} name="honeypot_teacher" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-tname`}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-tname`}
            name="name"
            type="text"
            className="field-control"
            autoComplete="name"
            required
            minLength={2}
            data-error={`${uid}-tname-err`}
          />
          <div id={`${uid}-tname-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please enter your full name.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-temail`}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-temail`}
            name="email"
            type="email"
            inputMode="email"
            className="field-control"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            data-error={`${uid}-temail-err`}
          />
          <div id={`${uid}-temail-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid email address.</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-tphone`}>
            WhatsApp / Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-tphone`}
            name="phone"
            type="tel"
            inputMode="tel"
            className="field-control"
            autoComplete="tel"
            required
            pattern="[0-9+\-\s()]{8,18}"
            data-error={`${uid}-tphone-err`}
          />
          <div id={`${uid}-tphone-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Enter a valid phone number.</span>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-tcred`}>
            Active qualification(s) <span aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-tcred-hint`} className="field-hint">
            Example: US CPA + CA, CFA Charterholder, US CMA, CPA Australia.
          </span>
          <input
            id={`${uid}-tcred`}
            name="credential"
            type="text"
            className="field-control"
            required
            aria-describedby={`${uid}-tcred-hint`}
            data-error={`${uid}-tcred-err`}
          />
          <div id={`${uid}-tcred-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please list your qualification(s).</span>
          </div>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label className="field-label" htmlFor={`${uid}-texam`}>
            Primary exam you want to teach <span aria-hidden="true">*</span>
          </label>
          <select id={`${uid}-texam`} name="exam" className="field-control" required defaultValue="US CPA">
            {PLATFORM_EXAMS.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${uid}-texp`}>
            Years of practice or teaching <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-texp`}
            name="experienceYears"
            type="text"
            inputMode="numeric"
            className="field-control"
            required
            data-error={`${uid}-texp-err`}
          />
          <div id={`${uid}-texp-err`} className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Please share your years of experience.</span>
          </div>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-tchapters`}>
          Your 1–2 signature chapters to teach 1-to-1 <span aria-hidden="true">*</span>
        </label>
        <span id={`${uid}-tchapters-hint`} className="field-hint">
          Tell us which exact chapter(s) you teach better than anyone else and why.
        </span>
        <textarea
          id={`${uid}-tchapters`}
          name="signatureChapters"
          className="field-control"
          required
          aria-describedby={`${uid}-tchapters-hint`}
          data-error={`${uid}-tchapters-err`}
        />
        <div id={`${uid}-tchapters-err`} className="error-msg">
          <AlertCircle size={15} aria-hidden="true" />
          <span>Please describe the specific chapter(s) you specialise in.</span>
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${uid}-tlink`}>
          LinkedIn profile or sample teaching video link (optional)
        </label>
        <input
          id={`${uid}-tlink`}
          name="linkedinUrl"
          type="url"
          inputMode="url"
          className="field-control"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="https://linkedin.com/in/..."
        />
      </div>

      <button type="submit" className="btn btn-gold" disabled={submitting}>
        <span>{submitting ? 'Submitting application...' : 'Apply to teach on the platform'}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
