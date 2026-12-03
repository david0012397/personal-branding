import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { credentialsTimeline, teachingMethodPillars } from '@/data/socialProof';
import { assetPath, siteConfig } from '@/data/siteConfig';
import { TeamSection } from '@/components/TeamSection';

export const metadata: Metadata = {
  title: 'About CA Rashmi Kathpal — CA, US CPA & CPA Australia Educator in Jalandhar',
  description:
    'Meet CA Rashmi Kathpal ("Accounts Expert"), founder of Rashmi Kathpal Commerce Institute in Krishna Nagar, Jalandhar. Triple-qualified in CA, US CPA & CPA Australia.',
  alternates: { canonical: '/about/' },
  openGraph: {
    title: 'About CA Rashmi Kathpal — CA, US CPA & CPA Australia',
    description:
      'My journey in practice and accountancy teaching since 2013 in Jalandhar—and why I am building a 1-to-1 chapter expert platform.',
    url: '/about/',
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="section-kicker">About Me</span>
              <h1>I believe accounting clicks the moment you see the logic behind the rule</h1>
              <p className="section-lead">
                I am CA Rashmi Kathpal—Chartered Accountant, US CPA, CPA Australia, practitioner, and founder of Rashmi Kathpal Commerce Institute in Krishna Nagar, Jalandhar.
              </p>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Students and parents across Jalandhar know me as the “Accounts Expert” <span className="confirm-tag">[CONFIRM BRAND STORY DETAILS WITH RASHMI]</span>. Since 2013 <span className="confirm-tag">[CONFIRM]</span>, I have taught alongside real client practice because accounting is not a list of dead rules—it is the language real businesses run on.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href="/courses/" className="btn btn-primary">
                  <span>Explore my courses</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/contact/" className="btn btn-outline">
                  <span>Book a free demo or call</span>
                </Link>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${assetPath('/images/rashmi-kathpal-480w.webp')} 480w, ${assetPath('/images/rashmi-kathpal-800w.webp')} 800w, ${assetPath('/images/rashmi-kathpal.webp')} 1005w`}
                  sizes="(max-width: 768px) 92vw, 460px"
                />
                <img
                  src={assetPath('/images/rashmi-kathpal.jpg')}
                  alt="CA Rashmi Kathpal at Rashmi Kathpal Commerce Institute in Jalandhar"
                  width={1005}
                  height={1024}
                  fetchPriority="high"
                  className="hero-portrait-img"
                />
              </picture>
              <div className="hero-portrait-caption">
                <span>Krishna Nagar, Jalandhar · Practice &amp; Teaching</span>
                <span>CA · US CPA · CPA Australia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Why I earned CA, US CPA, and CPA Australia—and how that helps my students</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                When a Class 12 or CA student asks why two different companies treat revenue, depreciation, or leases differently, textbook shortcuts fall apart. Qualifying across Indian Chartered Accountancy (ICAI), US CPA, and CPA Australia forced me to examine accounting principles across Indian AS/Ind AS, US GAAP, and IFRS/AASB side by side.
              </p>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                That perspective changes how I teach even a first-week Class 11 student in Jalandhar: we focus on economic substance, clean working notes, and step-by-step clarity rather than trick mnemonics.
              </p>
              <div className="card card-tint">
                <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  <span>Rooted in Jalandhar, teaching globally</span>
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                  My institute sits in Krishna Nagar, Jalandhar, serving commerce families across Punjab offline and live online. Next, I am building a dedicated 1-to-1 global chapter marketplace so US CPA, CPA Australia, CPA Canada, CFA, and US CMA learners everywhere can learn tough chapters directly from specialists.
                </p>
              </div>
            </div>

            <div className="card">
              <h3>Credentials &amp; Practice Timeline</h3>
              <ol style={{ display: 'grid', gap: '1.125rem' }}>
                {credentialsTimeline.map((item) => (
                  <li
                    key={item.title}
                    style={{
                      paddingInlineStart: '1rem',
                      borderInlineStart: '2px solid var(--color-brand-blue)',
                      display: 'grid',
                      gap: '0.25rem',
                    }}
                  >
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-gold-deep)' }}>
                      {item.year}
                    </span>
                    <strong style={{ color: 'var(--color-navy)' }}>{item.title}</strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{item.detail}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <TeamSection surface="paper" />

      <section className="section section-tint">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Classroom Standards</span>
            <h2>How every batch runs at Rashmi Kathpal Commerce Institute</h2>
          </div>

          <div className="grid-3">
            {teachingMethodPillars.map((p) => (
              <div key={p.number} className="card">
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: 'var(--color-brand-blue)' }}>
                  {p.number}
                </span>
                <h3 style={{ fontSize: '1.1875rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>{p.detail}</p>
              </div>
            ))}

            <div className="card card-tint">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                <ShieldCheck size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)' }} />
                <span>Independent Academic Integrity</span>
              </div>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                {siteConfig.compliance.nonAffiliationStatement}
              </p>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-ink)' }}>
                {siteConfig.compliance.resultsDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div style={{ maxWidth: '40rem', display: 'grid', gap: '0.5rem' }}>
              <h2>Want to attend a trial lecture or discuss your study plan?</h2>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Speak directly with our team about Class 11–12 Accountancy, CA Foundation, CA Intermediate, or global US CPA / CPA Australia mentoring.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link href="/contact/" className="btn btn-primary">
                <BookOpen size={17} aria-hidden="true" />
                <span>Enquire or book free demo</span>
              </Link>
              <Link href="/platform/" className="btn btn-outline">
                <Award size={17} aria-hidden="true" />
                <span>See 1-to-1 platform</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
