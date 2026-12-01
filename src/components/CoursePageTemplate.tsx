'use client';

import React from 'react';
import Link from 'next/link';
import { CalendarCheck, CheckCircle2, Clock, GraduationCap, MapPin, MessageCircle } from 'lucide-react';
import type { CourseItem } from '@/types/content';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import { testimonialSlots } from '@/data/socialProof';
import { useBookingModal } from './BookingProvider';
import { CourseEnquiryForm } from './CourseEnquiryForm';
import { FaqAccordion } from './FaqAccordion';
import { JsonLd, getCourseSchema, getFaqSchema } from './JsonLd';
import { trackEvent } from '@/lib/analytics';

export function CoursePageTemplate({ course }: { course: CourseItem }) {
  const { openDemoModal } = useBookingModal();

  const matchingTestimonials = testimonialSlots.filter((t) =>
    t.course.toLowerCase().includes(course.shortTitle.toLowerCase().split(' ')[0])
  );
  const displayTestimonials = matchingTestimonials.length > 0 ? matchingTestimonials : testimonialSlots.slice(0, 2);

  return (
    <>
      <JsonLd data={getCourseSchema(course)} />
      {course.faqs.length > 0 && <JsonLd data={getFaqSchema(course.faqs)} />}

      <section className="section-tight section-paper">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', fontSize: '0.875rem' }}>
            <Link href="/">Home</Link>
            <span aria-hidden="true" style={{ marginInline: '0.5rem', color: 'var(--color-ink-subtle)' }}>/</span>
            <Link href="/courses/">Courses</Link>
            <span aria-hidden="true" style={{ marginInline: '0.5rem', color: 'var(--color-ink-subtle)' }}>/</span>
            <span aria-current="page" style={{ color: 'var(--color-ink-muted)' }}>{course.shortTitle}</span>
          </nav>

          <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '52rem' }}>
            <span className="badge badge-blue">{course.category}</span>
            <h1>{course.title}</h1>
            <p className="section-lead">{course.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openDemoModal(course.shortTitle)}
              >
                <CalendarCheck size={17} aria-hidden="true" />
                <span>Book a free demo</span>
              </button>
              <a
                href={buildWhatsAppUrl(`Namaste Rashmi Ma'am, I'd like details and fee structure for ${course.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                onClick={() => trackEvent('whatsapp_click', { location: 'course_hero', course: course.slug })}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid-4" style={{ marginTop: '2.5rem' }}>
            <div className="card">
              <div className="section-kicker"><MapPin size={16} aria-hidden="true" /> Mode</div>
              <p style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{course.mode}</p>
            </div>
            <div className="card">
              <div className="section-kicker"><CalendarCheck size={16} aria-hidden="true" /> Batch Dates</div>
              <p style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{course.batchDates}</p>
            </div>
            <div className="card">
              <div className="section-kicker"><Clock size={16} aria-hidden="true" /> Duration &amp; Fees</div>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{course.duration}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{course.fees}</p>
            </div>
            <div className="card">
              <div className="section-kicker"><GraduationCap size={16} aria-hidden="true" /> Faculty</div>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{course.faculty}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Who this is for &amp; learning outcomes</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                <strong>Target learners:</strong> {course.audience}
              </p>
              <ul style={{ display: 'grid', gap: '0.875rem' }}>
                {course.outcomes.map((outcome, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={20} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '2px' }} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card card-tint">
              <h3>Batch Status</h3>
              <p style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{course.batchStatus}</p>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                Need clarity on timings, offline seats in Krishna Nagar, Jalandhar, or live online access? Send an enquiry below or message directly on WhatsApp.
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-ink-subtle)' }}>
                {siteConfig.compliance.resultsDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Current Syllabus</span>
            <h2>{course.syllabusTitle}</h2>
            {course.syllabusVerificationNote && (
              <p className="section-lead">
                <span className="confirm-tag">{course.syllabusVerificationNote}</span>{' '}
                Always verify the latest exam notifications and paper updates directly on the official governing body website before registering.
              </p>
            )}
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Paper / Unit</th>
                  <th scope="col">Subject Title</th>
                  <th scope="col">Key Topics Covered</th>
                  <th scope="col">Weightage</th>
                </tr>
              </thead>
              <tbody>
                {course.syllabusUnits.map((unit) => (
                  <tr key={unit.code}>
                    <td style={{ fontWeight: 700, color: 'var(--color-navy)', whiteSpace: 'nowrap' }}>{unit.code}</td>
                    <td style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{unit.title}</td>
                    <td style={{ color: 'var(--color-ink-muted)' }}>{unit.details}</td>
                    <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{unit.weightage || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="course-enquiry">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Enquire or book a free demo for {course.shortTitle}</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Share your details below. Parents and students receive current batch timings, fee schedule, and an invitation to attend a free introductory lecture.
              </p>

              <div className="card">
                <h3 style={{ fontSize: '1.125rem' }}>Student &amp; Parent Feedback</h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {displayTestimonials.map((t) => (
                    <blockquote
                      key={t.id}
                      style={{
                        margin: 0,
                        paddingInlineStart: '1rem',
                        borderInlineStart: '3px solid var(--color-gold)',
                        display: 'grid',
                        gap: '0.35rem',
                      }}
                    >
                      <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{t.quote}</p>
                      <footer style={{ fontSize: '0.8125rem', color: 'var(--color-ink-muted)', fontWeight: 600 }}>
                        {t.authorLabel} — {t.course} ({t.format})
                      </footer>
                    </blockquote>
                  ))}
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-ink-subtle)' }}>
                  {siteConfig.compliance.resultsDisclaimer}
                </p>
              </div>
            </div>

            <div className="card">
              <CourseEnquiryForm
                formId={`enquiry-${course.slug}`}
                initialCourse={course.shortTitle === 'Class 11 CBSE' ? 'Class 11 CBSE (Accounts / Eco / BSt)' : course.shortTitle === 'Class 12 CBSE' ? 'Class 12 CBSE (Accounts / Eco / BSt)' : course.shortTitle}
                source={`course_page_${course.slug}`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container-narrow">
          <div className="section-header">
            <h2 id="course-faq-heading">Frequently asked questions — {course.shortTitle}</h2>
          </div>
          <FaqAccordion items={course.faqs} labelId="course-faq-heading" />
        </div>
      </section>
    </>
  );
}
