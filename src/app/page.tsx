import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { courses } from '@/data/courses';
import { generalFaqs } from '@/data/faqs';
import { assetPath, siteConfig } from '@/data/siteConfig';
import {
  articles,
  credentialsTimeline,
  resultSlots,
  teachingMethodPillars,
  trustMetrics,
  youtubeSlots,
} from '@/data/socialProof';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaButtons, HeroButtons, TestimonialsShowcase } from '@/components/HomeClientSections';
import { JsonLd, getFaqSchema } from '@/components/JsonLd';
import { LeadMagnetSection } from '@/components/LeadMagnetSection';
import { TeamSection } from '@/components/TeamSection';
import { StudentsSection } from '@/components/StudentsSection';

export const metadata: Metadata = {
  title: 'CA Rashmi Kathpal — CA Coaching in Jalandhar, Class 11–12 & Global Finance',
  description:
    'Learn Accounting and Finance from CA Rashmi Kathpal (CA, US CPA, CPA Australia) in Krishna Nagar, Jalandhar & online. CA Foundation, CA Intermediate & CBSE Class 11–12 coaching.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Learn Accounting and Finance from a CA, US CPA and CPA Australia',
    description:
      'Concept-first CA Foundation, CA Intermediate & CBSE Class 11–12 Accountancy, Economics and Business Studies coaching in Jalandhar and online.',
    url: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={getFaqSchema(generalFaqs)} />

      {/* Section 2: Hero (Section 1 Announcement Bar is in BrandHeader) */}
      <section className="hero-section fade-enter">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Learn Accounting and Finance from a CA, US CPA and CPA Australia</h1>

            <p className="hero-promise">
              I teach CA Foundation, CA Intermediate, and Class 11–12 Commerce in Jalandhar and online—so you build lasting concept clarity instead of memorising entries.
            </p>

            <HeroButtons />

            <ul className="credential-chips" aria-label="Verified credentials and location">
              <li className="credential-chip">
                <Award size={15} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                <span>Chartered Accountant (CA)</span>
              </li>
              <li className="credential-chip">
                <Award size={15} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                <span>US CPA</span>
              </li>
              <li className="credential-chip">
                <Award size={15} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                <span>CPA Australia</span>
              </li>
              <li className="credential-chip">
                <MapPin size={15} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)' }} />
                <span>Krishna Nagar, Jalandhar · Online</span>
              </li>
            </ul>
          </div>

          <div className="hero-portrait-wrap">
            <picture>
              <source
                type="image/webp"
                srcSet={`${assetPath('/images/rashmi-kathpal-480w.webp')} 480w, ${assetPath('/images/rashmi-kathpal-800w.webp')} 800w, ${assetPath('/images/rashmi-kathpal.webp')} 1005w`}
                sizes="(max-width: 640px) 92vw, (max-width: 960px) 75vw, 440px"
              />
              <img
                src={assetPath('/images/rashmi-kathpal.jpg')}
                alt="CA Rashmi Kathpal seated at her desk in Jalandhar—Chartered Accountant, US CPA, and CPA Australia educator"
                width={1005}
                height={1024}
                fetchPriority="high"
                className="hero-portrait-img"
              />
            </picture>
            <div className="hero-portrait-caption">
              <span>Founder, Rashmi Kathpal Commerce Institute (“Accounts Expert”)</span>
              <span>In teaching &amp; practice since 2013 <span className="confirm-tag">[CONFIRM]</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Trust Strip */}
      <section className="trust-strip" aria-label="Experience and verification summary">
        <div className="container">
          <div className="trust-grid">
            {trustMetrics.map((metric) => (
              <div key={metric.label} className="trust-item">
                <div className="trust-value">{metric.value}</div>
                <p className="trust-label">
                  {metric.label} <span className="confirm-tag">{metric.confirmFlag}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Courses Grid */}
      <section className="section section-paper" id="courses">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">
              <BookOpen size={17} aria-hidden="true" />
              <span>Courses &amp; Mentorship</span>
            </span>
            <h2>Structured batches for CA aspirants and Class 11–12 students</h2>
            <p className="section-lead">
              Every course lists clearly who it is meant for, offline/online mode, and current batch status. Hinglish classroom explanations help Punjab and North India students grasp dense accounting rules quickly.
            </p>
          </div>

          <div className="grid-3">
            {courses.map((course) => (
              <article key={course.slug} className="card card-interactive">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-blue">{course.category}</span>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--color-ink-muted)', fontWeight: 600 }}>
                    {course.shortTitle}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.375rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.9375rem' }}>{course.summary}</p>

                <dl style={{ margin: 0, display: 'grid', gap: '0.5rem', fontSize: '0.875rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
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
                    <dd style={{ margin: 0, display: 'inline', color: 'var(--color-teal-accessible)', fontWeight: 600 }}>
                      {course.batchStatus}
                    </dd>
                  </div>
                </dl>

                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link href={`/courses/${course.slug}/`} className="btn btn-primary" style={{ width: '100%' }}>
                    <span>View {course.shortTitle} syllabus &amp; fees</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Meet Rashmi */}
      <section className="section section-surface" id="meet-rashmi">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">Meet Rashmi</span>
              <h2>Why I teach accounting the way practitioners use it</h2>
              <p style={{ color: 'var(--color-ink)' }}>
                I started Rashmi Kathpal Commerce Institute in Krishna Nagar, Jalandhar because too many bright commerce students drop out of CA or fear Class 12 Accountancy—not because they lack intelligence, but because nobody slowed down to explain the <em>why</em> behind a ledger entry.
              </p>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Over more than a decade of teaching alongside active CA practice <span className="confirm-tag">[CONFIRM START YEAR 2013]</span>, earning my CA, US CPA, and CPA Australia credentials showed me that whether you read Indian Accounting Standards, US GAAP, or IFRS, the underlying business logic stays consistent when taught honestly.
              </p>

              {/* Intro Video Placeholder Slot */}
              <div className="card card-tint">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                  <PlayCircle size={20} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  <span>2-Minute Intro Video from CA Rashmi Kathpal</span>
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                  Video slot ready for Rashmi’s recorded welcome message in English/Hinglish explaining her classroom approach and upcoming batches.{' '}
                  <span className="confirm-tag">[SUPPLY INTRO VIDEO / YOUTUBE URL]</span>
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Link href="/about/" className="btn btn-outline">
                    <span>Read my full story</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Credentials &amp; Milestones Timeline</h3>
              <ol style={{ display: 'grid', gap: '1rem', marginTop: '0.5rem' }}>
                {credentialsTimeline.map((step) => (
                  <li
                    key={step.title}
                    style={{
                      paddingInlineStart: '1rem',
                      borderInlineStart: '2px solid var(--color-brand-blue)',
                      display: 'grid',
                      gap: '0.25rem',
                    }}
                  >
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-gold-deep)' }}>
                      {step.year}
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{step.title}</div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5b: Practice & Academic Team */}
      <TeamSection surface="paper" />

      {/* Section 6: The Method */}
      <section className="section section-tint" id="teaching-method">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">The Method</span>
            <h2>Five classroom standards parents and students can hold me to</h2>
            <p className="section-lead">
              No shortcuts, no rushed slides at exam time, and no false rank promises—just repeatable classroom discipline.
            </p>
          </div>

          <div className="grid-3">
            {teachingMethodPillars.map((pillar) => (
              <div key={pillar.number} className="card">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-brand-blue)', fontVariantNumeric: 'tabular-nums' }}>
                  {pillar.number}
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>{pillar.title}</h3>
                <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.9375rem' }}>{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Results Wall */}
      <section className="section section-paper" id="results">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>Verified Results Policy</span>
            </span>
            <h2>Verified Results Wall — exam, year, attempt &amp; written consent</h2>
            <p className="section-lead">
              We never publish unverified percentages, anonymous toppers, or blanket pass claims. Every student milestone published here includes the exact exam, year, attempt, and signed student permission.
            </p>
          </div>

          <div className="grid-2">
            {resultSlots.map((res) => (
              <article key={res.id} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span className="badge badge-teal">{res.exam}</span>
                  <span className="confirm-tag">{res.confirmed ? 'Verified' : '[CONFIRM WITH RASHMI]'}</span>
                </div>
                <h3 style={{ fontSize: '1.1875rem' }}>{res.studentLabel}</h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{res.highlight}</p>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)', display: 'grid', gap: '0.25rem' }}>
                  <div><strong>Year:</strong> {res.year}</div>
                  <div><strong>Attempt:</strong> {res.attempt}</div>
                  <div><strong>Consent:</strong> {res.consentNote}</div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-ink-muted)' }}>
              {siteConfig.compliance.resultsDisclaimer}
            </p>
            <Link href="/results/" className="btn btn-outline">
              <span>Explore Results &amp; Verification Policy</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7b: Students Gallery */}
      <StudentsSection surface="tint" />

      {/* Section 8: Testimonials */}
      <section className="section section-surface" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Student &amp; Parent Voices</span>
            <h2>Reviews tagged by course—Text, Video &amp; Google Reviews</h2>
            <p className="section-lead">
              Filter by course to see what CA Foundation, CA Intermediate, and Class 11–12 families value most. Placeholder slots below await Rashmi’s verified quotes and permissioned Google Reviews.
            </p>
          </div>
          <TestimonialsShowcase />
        </div>
      </section>

      {/* Section 9: Free Resources (Lead Magnet + YouTube + Blog) */}
      <section className="section section-tint" id="free-resources">
        <div className="container" style={{ display: 'grid', gap: '3rem' }}>
          <div>
            <div className="section-header">
              <span className="section-kicker">Free Study Resources</span>
              <h2>Revision sheets, concept videos &amp; straight-talking articles</h2>
              <p className="section-lead">
                Download practical formula handbooks, preview upcoming video lessons, or read honest guides on ICAI New Scheme and CBSE Board preparation.
              </p>
            </div>
            <LeadMagnetSection />
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              <h3>Latest YouTube Concept Lessons</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                Embedded video slots ready for Rashmi’s official YouTube links <span className="confirm-tag">[CONFIRM YOUTUBE CHANNEL]</span>.
              </p>
              <ul style={{ display: 'grid', gap: '0.875rem' }}>
                {youtubeSlots.map((vid) => (
                  <li
                    key={vid.id}
                    style={{
                      padding: '0.875rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--color-ivory)',
                      border: '1px solid var(--color-border)',
                      display: 'grid',
                      gap: '0.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.8125rem' }}>
                      <span style={{ color: 'var(--color-teal-accessible)', fontWeight: 600 }}>{vid.courseTag}</span>
                      <span style={{ color: 'var(--color-ink-muted)' }}>{vid.duration}</span>
                    </div>
                    <strong style={{ color: 'var(--color-navy)', fontSize: '0.9375rem' }}>{vid.title}</strong>
                  </li>
                ))}
              </ul>
              <Link href="/learn/" className="btn btn-outline">
                <span>Browse all learning resources</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="card">
              <h3>Latest Study Guides &amp; Blog</h3>
              <ul style={{ display: 'grid', gap: '1rem' }}>
                {articles.map((post) => (
                  <li
                    key={post.slug}
                    style={{
                      paddingBottom: '1rem',
                      borderBottom: '1px solid var(--color-border)',
                      display: 'grid',
                      gap: '0.35rem',
                    }}
                  >
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-gold-deep)' }}>
                      {post.category} · {post.readTime}
                    </span>
                    <Link
                      href={`/learn/${post.slug}/`}
                      style={{ fontWeight: 700, fontSize: '1.0625rem', color: 'var(--color-navy)', textDecoration: 'none' }}
                    >
                      {post.title}
                    </Link>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{post.excerpt}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Global 1-to-1 Platform Teaser */}
      <section className="section section-navy" data-surface="navy" id="platform-teaser">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">
                <Sparkles size={17} aria-hidden="true" />
                <span>Building Next — Global 1-to-1 Chapter Platform</span>
              </span>
              <h2>One tough chapter. One focused hour. One verified master of that chapter.</h2>
              <p>
                Beyond Jalandhar classrooms, I am building a global marketplace for <strong>US CPA, CPA Australia, CPA Canada, CFA, and US CMA</strong> candidates. Instead of buying a 400-hour bundle for two difficult topics, book one hour 1-to-1 with an expert who teaches only the chapters they practise and master.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href="/platform/#student-waitlist" className="btn btn-gold">
                  <span>Join student waitlist</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/platform/#teach-on-platform" className="btn btn-outline">
                  <span>Teach on the platform</span>
                </Link>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-navy-elevated)',
                border: '1px solid var(--color-on-navy-border)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-6)',
                display: 'grid',
                gap: '1rem',
              }}
            >
              <h3 style={{ fontSize: '1.25rem' }}>How the upcoming platform works</h3>
              <ul style={{ display: 'grid', gap: '0.875rem', color: 'var(--color-on-navy-muted)', fontSize: '0.9375rem' }}>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)', flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Targeted 1-to-1 sessions:</strong> Pick the exact chapter—such as US GAAP Leases, Consolidation, Derivatives, or Cost Variance—and resolve it in 60 minutes.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <Users size={18} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)', flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Chapter-vetted educators:</strong> Practicing CPAs, CAs, CFAs, and CMAs apply to teach only 1–2 signature chapters they have mastered.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <ShieldCheck size={18} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)', flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Independent tutoring:</strong> Not affiliated with AICPA, CPA Australia, CPA Canada, CFA Institute, or IMA.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: FAQs */}
      <section className="section section-paper" id="faq">
        <div className="container-narrow">
          <div className="section-header">
            <span className="section-kicker">Questions Parents &amp; Students Ask</span>
            <h2 id="home-faq-heading">Frequently asked questions</h2>
          </div>
          <FaqAccordion items={generalFaqs} labelId="home-faq-heading" />
        </div>
      </section>

      {/* Section 12: Final Call to Action with Contact Details */}
      <section className="section section-surface" id="final-cta">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Ready to see if my teaching style fits you?</h2>
              <p className="section-lead">
                Attend a free introductory session offline in Krishna Nagar, Jalandhar or live online. Talk directly with me before choosing a batch.
              </p>
              <FinalCtaButtons />
            </div>

            <div className="card card-tint">
              <h3>Rashmi Kathpal Commerce Institute</h3>
              <dl style={{ margin: 0, display: 'grid', gap: '0.75rem', fontSize: '0.9375rem' }}>
                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <MapPin size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <dt className="visually-hidden">Address</dt>
                    <dd style={{ margin: 0 }}>{siteConfig.contact.addressFull}</dd>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                  <Phone size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0 }} />
                  <div>
                    <dt className="visually-hidden">Phone</dt>
                    <dd style={{ margin: 0 }}>
                      <a href={siteConfig.contact.phoneHref} style={{ fontWeight: 700 }}>
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                  <Mail size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0 }} />
                  <div>
                    <dt className="visually-hidden">Email</dt>
                    <dd style={{ margin: 0 }}>
                      <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{' '}
                      <span className="confirm-tag">[CONFIRM DOMAIN EMAIL]</span>
                    </dd>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <Clock size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <dt className="visually-hidden">Hours</dt>
                    <dd style={{ margin: 0 }}>{siteConfig.contact.hours}</dd>
                  </div>
                </div>
              </dl>

              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <span>Open location in Google Maps</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
