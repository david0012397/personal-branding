'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import { freeGuides } from '@/data/socialProof';
import { trackEvent } from '@/lib/analytics';

interface StoredSubmission {
  type?: string;
  name?: string;
  company?: string;
  country?: string;
  service?: string;
  software?: string;
  scope?: string;
  phone?: string;
  email?: string;
  course?: string;
  exam?: string;
  level?: string;
  city?: string;
  mode?: string;
  guideId?: string;
  guideTitle?: string;
  guideHref?: string;
  chapterNeed?: string;
  signatureChapters?: string;
}

export function ThankYouClient() {
  const [typeParam, setTypeParam] = useState('enquiry');
  const [courseParam, setCourseParam] = useState('');
  const [guideParam, setGuideParam] = useState('');
  const [submission, setSubmission] = useState<StoredSubmission | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setTypeParam(params.get('type') || 'enquiry');
      setCourseParam(params.get('course') || '');
      setGuideParam(params.get('guide') || '');

      const raw = sessionStorage.getItem('rk_last_submission');
      if (raw) {
        setSubmission(JSON.parse(raw) as StoredSubmission);
      }
    } catch {
      // Ignore storage or URL parsing issues
    }
  }, []);

  const matchedGuide =
    freeGuides.find((g) => g.id === (submission?.guideId || guideParam)) || freeGuides[0];

  const isGuide = typeParam === 'guide';
  const isWaitlist = typeParam === 'waitlist';
  const isTeacher = typeParam === 'teacher';
  const isBusiness = typeParam === 'business';

  const whatsappSummary = isBusiness
    ? `Hello CA Rashmi Kathpal, we submitted a business work enquiry for "${submission?.service || courseParam}". Name: ${submission?.name || ''}, Company: ${submission?.company || ''}, Country: ${submission?.country || ''}, Software: ${submission?.software || ''}.`
    : isWaitlist
    ? `Namaste Rashmi Ma'am, I joined the 1-to-1 platform waitlist for ${submission?.exam || courseParam}. Name: ${submission?.name || 'Student'}`
    : isTeacher
    ? `Namaste Rashmi Ma'am, I submitted a chapter-expert teaching application for ${submission?.exam || courseParam}. Name: ${submission?.name || 'Educator'}`
    : isGuide
    ? `Namaste Rashmi Ma'am, I just downloaded "${matchedGuide.title}" and wanted to connect.`
    : `Namaste Rashmi Ma'am, I just submitted an enquiry for ${submission?.course || courseParam || 'your classes'}. Name: ${submission?.name || ''}, Class/Level: ${submission?.level || ''}, City: ${submission?.city || ''}, Mode: ${submission?.mode || ''}.`;

  const heading = isBusiness
    ? 'Consultation request received'
    : isGuide
    ? 'Your study guide is unlocked'
    : isWaitlist
    ? 'Waitlist request recorded'
    : isTeacher
    ? 'Expert teacher application recorded'
    : 'Thank you — your enquiry is recorded';

  return (
    <div className="card" style={{ display: 'grid', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-teal-accessible)' }}>
        <CheckCircle2 size={28} aria-hidden="true" />
        <span style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Submission Summary</span>
      </div>

      <h1>{heading}</h1>

      {!siteConfig.forms.enquiryEndpoint && !isGuide && (
        <div
          style={{
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-warning-bg)',
            border: '1px solid var(--color-warning-border)',
            color: 'var(--color-warning-text)',
            fontSize: '0.9375rem',
          }}
        >
          <strong>Preview Mode Notice:</strong> No live email/CRM webhook URL is configured yet in <code>.env</code>. Click the WhatsApp button below right now to send your formatted enquiry directly to <strong>{siteConfig.contact.phoneDisplay}</strong>.
        </div>
      )}

      {submission && (
        <dl
          style={{
            margin: 0,
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-ivory)',
            border: '1px solid var(--color-border)',
            display: 'grid',
            gap: '0.5rem',
            fontSize: '0.9375rem',
          }}
        >
          {submission.name && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Name: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.name}</dd>
            </div>
          )}
          {submission.company && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Company / Firm: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.company}</dd>
            </div>
          )}
          {submission.country && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Jurisdiction: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.country}</dd>
            </div>
          )}
          {submission.software && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Software: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.software}</dd>
            </div>
          )}
          {(submission.service || submission.course || submission.exam || courseParam) && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Service / Track: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.service || submission.course || submission.exam || courseParam}</dd>
            </div>
          )}
          {submission.level && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Class / Level: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.level}</dd>
            </div>
          )}
          {submission.city && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>City: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.city}</dd>
            </div>
          )}
          {submission.mode && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Preferred Mode: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.mode}</dd>
            </div>
          )}
          {submission.chapterNeed && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Focus Chapter: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.chapterNeed}</dd>
            </div>
          )}
          {submission.signatureChapters && (
            <div>
              <dt style={{ display: 'inline', fontWeight: 700 }}>Signature Chapters: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{submission.signatureChapters}</dd>
            </div>
          )}
        </dl>
      )}

      {isGuide && (
        <div
          style={{
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-teal-soft)',
            border: '1px solid var(--color-teal)',
            display: 'grid',
            gap: '0.75rem',
          }}
        >
          <strong style={{ color: 'var(--color-navy)' }}>{matchedGuide.title}</strong>
          <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{matchedGuide.description}</p>
          <div>
            <a
              href={matchedGuide.fileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => trackEvent('lead_magnet_download', { guide: matchedGuide.id })}
            >
              <Download size={17} aria-hidden="true" />
              <span>Open &amp; Save PDF Guide</span>
            </a>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <a
          href={buildWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          onClick={() => trackEvent('whatsapp_click', { location: 'thank_you' })}
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>Send details via WhatsApp now</span>
        </a>

        <Link href="/courses/" className="btn btn-outline">
          <span>Browse Courses</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
