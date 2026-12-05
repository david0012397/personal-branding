import React from 'react';
import { GraduationCap } from 'lucide-react';
import { studentsList } from '@/data/students';
import { assetPath, siteConfig } from '@/data/siteConfig';
import { MarqueeLoop } from '@/components/MarqueeLoop';

export function StudentsSection({ surface = 'surface' }: { surface?: 'paper' | 'surface' | 'tint' }) {
  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  return (
    <section className={sectionClass} id="students">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <GraduationCap size={17} aria-hidden="true" />
            <span>The Academy Corner · Students Mentored</span>
          </span>
          <h2>Students mentored through part-time coaching</h2>
          <p className="section-lead">
            Alongside my international accounting practice, I mentor select part-time commerce and CA batches in Jalandhar. Here are students from our community.
          </p>
        </div>

        <MarqueeLoop label="Students Mentored Loop" durationSeconds={54}>
          {studentsList.map((student) => (
            <figure key={student.id} className="card student-card">
              <div className="student-photo-ring">
                <div className="student-photo-frame">
                  <img
                    src={assetPath(student.photoPath)}
                    alt={student.photoAlt}
                    width={272}
                    height={272}
                    loading="eager"
                    className="student-photo-img"
                  />
                </div>
              </div>
              <figcaption className="student-card-caption">
                <div className="student-name">{student.name}</div>
                <div className="student-meta">{student.programNote}</div>
              </figcaption>
            </figure>
          ))}
        </MarqueeLoop>

        <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
          {siteConfig.compliance.resultsDisclaimer} Student photos are displayed with consent confirmation tracked per record.
        </p>
      </div>
    </section>
  );
}
