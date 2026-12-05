import React from 'react';
import { Briefcase, Globe2, GraduationCap, MonitorCheck, Users } from 'lucide-react';
import { teamMembers, teamSoftwareStack } from '@/data/team';
import { assetPath } from '@/data/siteConfig';
import { MarqueeLoop } from '@/components/MarqueeLoop';

export function TeamSection({ surface = 'paper' }: { surface?: 'paper' | 'surface' | 'tint' }) {
  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  return (
    <section className={sectionClass} id="team">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Users size={17} aria-hidden="true" />
            <span>The Practice &amp; Academic Team</span>
          </span>
          <h2>Experienced accounting professionals supporting every client and student</h2>
          <p className="section-lead">
            Alongside my own teaching and CA/CPA practice, our team brings 3 to 15 years of hands-on Indian and international accounting experience—including work with Canadian firms and modern accounting platforms.
          </p>
        </div>

        <MarqueeLoop label="Practice & Academic Team Loop" durationSeconds={44}>
          {teamMembers.map((member) => (
            <article key={member.id} className="card team-card">
              <div className="team-photo-ring">
                <div className="team-photo-frame">
                  <img
                    src={assetPath(member.photoPath)}
                    alt={member.photoAlt}
                    width={300}
                    height={300}
                    loading="eager"
                    className="team-photo-img"
                  />
                </div>
              </div>

              <div className="team-card-body">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0.4rem' }}>
                  <span className="badge badge-teal">
                    <Globe2 size={13} aria-hidden="true" />
                    <span>{member.specialization}</span>
                  </span>
                  {member.confirmNote && <span className="confirm-tag">{member.confirmNote}</span>}
                </div>

                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>{member.name}</h3>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-brand-blue)', marginTop: '0.2rem' }}>
                    {member.role}
                  </p>
                </div>

                <dl className="team-meta-list">
                  <div className="team-meta-row">
                    <GraduationCap size={16} aria-hidden="true" style={{ color: 'var(--color-gold-deep)', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <dt className="visually-hidden">Qualification</dt>
                      <dd style={{ margin: 0 }}>
                        <strong>Qualification:</strong> {member.qualification}
                      </dd>
                    </div>
                  </div>
                  <div className="team-meta-row">
                    <Briefcase size={16} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <dt className="visually-hidden">Experience</dt>
                      <dd style={{ margin: 0 }}>
                        <strong>Experience:</strong> {member.experience}
                      </dd>
                    </div>
                  </div>
                </dl>

                {member.software && member.software.length > 0 && (
                  <div style={{ marginTop: 'auto', width: '100%', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                      <MonitorCheck size={15} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)' }} />
                      <span>Software Expertise</span>
                    </div>
                    <div className="software-chips">
                      {member.software.map((sw) => (
                        <span key={sw} className="software-chip">
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </MarqueeLoop>

        <div className="card card-tint" style={{ marginTop: '2rem' }}>
          <div style={{ display: 'grid', gap: '1.125rem' }}>
            <strong style={{ color: 'var(--color-navy)', fontSize: '1.0625rem' }}>
              Accounting Software &amp; Platforms
            </strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', alignItems: 'center' }}>
              {teamSoftwareStack.map((tool) => (
                <img
                  key={tool.name}
                  src={assetPath(tool.logoPath)}
                  alt={tool.alt}
                  width={156}
                  height={56}
                  loading="lazy"
                  style={{ height: '52px', width: 'auto', borderRadius: '10px', boxShadow: 'var(--shadow-xs)' }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
