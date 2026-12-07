import React from 'react';
import { Award } from 'lucide-react';
import { recognitionMoments } from '@/data/achievements';
import { assetPath } from '@/data/siteConfig';
import { MarqueeLoop } from '@/components/MarqueeLoop';

export function MomentsOfRecognitionSection({ surface = 'paper' }: { surface?: 'paper' | 'surface' | 'tint' }) {
  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  return (
    <section className={sectionClass} id="recognition">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Award size={17} aria-hidden="true" />
            <span>Moments of Recognition</span>
          </span>
          <h2>Honours, ICAI conclaves &amp; speaking engagements</h2>
          <p className="section-lead">
            Highlights from ICAI branch felicitations, Yugantar mega conferences, judging panels, academic forums, and keynote speaking appearances across Rashmi’s practice and mentorship journey.
          </p>
        </div>

        <MarqueeLoop label="Moments of Recognition Loop" durationSeconds={64}>
          {recognitionMoments.map((item) => (
            <article key={item.id} className="card recognition-card">
              <div className="recognition-photo-ring">
                <div className="recognition-photo-frame">
                  <img
                    src={assetPath(item.imagePath)}
                    alt={item.imageAlt}
                    width={360}
                    height={360}
                    loading="eager"
                    className="recognition-photo-img"
                  />
                </div>
              </div>
              <div className="recognition-card-body">
                <span className="badge badge-gold">{item.category}</span>
                <h3 style={{ fontSize: '1.125rem', lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-brand-blue)', margin: 0 }}>
                  {item.subtitle}
                </p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </MarqueeLoop>
      </div>
    </section>
  );
}
