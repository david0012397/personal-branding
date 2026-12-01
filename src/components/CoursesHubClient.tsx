'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { courses } from '@/data/courses';
import { useBookingModal } from './BookingProvider';
import { trackEvent } from '@/lib/analytics';

export function CoursesHubClient() {
  const [category, setCategory] = useState<'All' | 'CA' | 'CBSE Class 11–12' | 'Global Exams'>('All');
  const { openDemoModal } = useBookingModal();

  const categories: ('All' | 'CA' | 'CBSE Class 11–12' | 'Global Exams')[] = [
    'All',
    'CA',
    'CBSE Class 11–12',
    'Global Exams',
  ];

  const filtered = category === 'All' ? courses : courses.filter((c) => c.category === category);

  return (
    <div>
      <div className="filter-bar" role="group" aria-label="Filter courses by stream">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-pill"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((course) => (
          <article key={course.slug} className="card card-interactive">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-blue">{course.category}</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-teal-accessible)', fontWeight: 600 }}>
                {course.shortTitle}
              </span>
            </div>

            <h2>{course.title}</h2>
            <p style={{ color: 'var(--color-ink-muted)' }}>{course.summary}</p>

            <dl style={{ margin: 0, display: 'grid', gap: '0.5rem', fontSize: '0.875rem', borderTop: '1px solid var(--color-border)', paddingTop: '0.875rem' }}>
              <div>
                <dt style={{ fontWeight: 700, color: 'var(--color-navy)', display: 'inline' }}>Who it is for: </dt>
                <dd style={{ margin: 0, display: 'inline', color: 'var(--color-ink-muted)' }}>{course.audience}</dd>
              </div>
              <div>
                <dt style={{ fontWeight: 700, color: 'var(--color-navy)', display: 'inline' }}>Mode: </dt>
                <dd style={{ margin: 0, display: 'inline', color: 'var(--color-ink-muted)' }}>{course.mode}</dd>
              </div>
              <div>
                <dt style={{ fontWeight: 700, color: 'var(--color-navy)', display: 'inline' }}>Batch status: </dt>
                <dd style={{ margin: 0, display: 'inline', color: 'var(--color-ink)' }}>{course.batchStatus}</dd>
              </div>
              <div>
                <dt style={{ fontWeight: 700, color: 'var(--color-navy)', display: 'inline' }}>Fees: </dt>
                <dd style={{ margin: 0, display: 'inline', color: 'var(--color-ink-muted)' }}>{course.fees}</dd>
              </div>
            </dl>

            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.625rem', paddingTop: '0.5rem' }}>
              <Link
                href={`/courses/${course.slug}/`}
                className="btn btn-primary"
                onClick={() => trackEvent('course_card_click', { course: course.slug })}
              >
                <span>Full syllabus &amp; details</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => openDemoModal(course.shortTitle)}
              >
                <CalendarCheck size={16} aria-hidden="true" />
                <span>Book demo</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
