import React from 'react';
import { GraduationCap } from 'lucide-react';
import { studentsList } from '@/data/students';
import { assetPath, siteConfig } from '@/data/siteConfig';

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

        <div className="students-grid">
          {studentsList.map((student) => (
            <figure key={student.id} className="card student-card">
              <div className="student-photo-frame">
                <img
                  src={assetPath(student.photoPath)}
                  alt={student.photoAlt}
                  width={400}
                  height={440}
                  loading="lazy"
                  className="student-photo-img"
                />
              </div>
              <figcaption className="student-card-caption">
                <div className="student-name">{student.name}</div>
                <div className="student-meta">{student.programNote}</div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
          {siteConfig.compliance.resultsDisclaimer} Student photos are displayed with consent confirmation tracked per record.
        </p>
      </div>
    </section>
  );
}
