import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe2,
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
  youtubeSlots,
} from '@/data/socialProof';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaButtons, HeroButtons, TestimonialsShowcase } from '@/components/HomeClientSections';
import { JsonLd, getFaqSchema } from '@/components/JsonLd';
import { LeadMagnetSection } from '@/components/LeadMagnetSection';
import { TeamSection } from '@/components/TeamSection';
import { StudentsSection } from '@/components/StudentsSection';

export const metadata: Metadata = {
  title: 'CA Rashmi Kathpal — CA, US CPA & CPA Australia | Accounting Practice & Mentorship',
  description:
    'CA Rashmi Kathpal is a triple-qualified Chartered Accountant (CA), US CPA, and CPA Australia leading Indian & international accounting practice, team advisory, and part-time CA/Commerce mentorship.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia',
    description:
      'Triple-qualified accounting leader and team with Indian, US, Canadian, and Australian accounting experience, plus part-time CA & Commerce mentorship.',
    url: '/',
  },
};

const authorityMetrics = [
  {
    value: 'CA · US CPA · CPA Australia',
    label: 'Triple global accreditation across Indian AS/Ind AS, US GAAP & IFRS/AASB',
  },
  {
    value: 'Since 2013',
    label: 'Active accounting practice & mentorship [CONFIRM START YEAR WITH RASHMI]',
  },
  {
    value: '3–15 Years Team Depth',
    label: 'Indian & foreign accounting, Canadian firm experience & Catpro, Tally, QuickBooks, Marg, Busy',
  },
];

export default function HomePage() {
  const localCoachingCourses = courses.filter((c) => c.slug !== 'ca-final' && c.slug !== 'global-certifications');

  return (
    <>
      <JsonLd data={getFaqSchema(generalFaqs)} />

      {/* Section 2: Hero — Rashmi Kathpal as Primary International Brand Authority */}
      <section className="hero-section fade-enter">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>CA Rashmi Kathpal — Chartered Accountant, US CPA &amp; CPA Australia</h1>

            <p className="hero-promise">
              I lead an accounting and advisory practice backed by triple global credentials and an experienced cross-border team—trusted by international businesses, Canadian firms, and dedicated finance learners.
            </p>

            <HeroButtons />

            <ul className="credential-chips" aria-label="Verified credentials and global standards">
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
                <Globe2 size={15} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)' }} />
                <span>India · US · Canada · Australia Standards</span>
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
                alt="CA Rashmi Kathpal — Chartered Accountant, US CPA, and CPA Australia"
                width={1005}
                height={1024}
                fetchPriority="high"
                className="hero-portrait-img"
              />
            </picture>
            <div className="hero-portrait-caption">
              <span>CA Rashmi Kathpal · Founder &amp; Principal</span>
              <span>Practice &amp; Mentorship since 2013 <span className="confirm-tag">[CONFIRM]</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Authority & Achievements Strip */}
      <section className="trust-strip" aria-label="Credentials and international practice summary">
        <div className="container">
          <div className="trust-grid">
            {authorityMetrics.map((metric) => (
              <div key={metric.value} className="trust-item">
                <div className="trust-value" style={{ fontSize: 'clamp(1.15rem, 1rem + 0.5vw, 1.45rem)' }}>
                  {metric.value}
                </div>
                <p className="trust-label">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Rashmi's Achievements & Practice Authority */}
      <section className="section section-surface" id="meet-rashmi">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">Achievements &amp; Leadership</span>
              <h2>Why international businesses and finance professionals trust my practice</h2>
              <p style={{ color: 'var(--color-ink)' }}>
                Earning Chartered Accountancy (ICAI), US CPA, and CPA Australia credentials required mastering Indian Accounting Standards (Ind AS/AS), US GAAP, and IFRS/AASB—not just on paper, but across real client reporting, tax compliance, and cross-border accounting workflows.
              </p>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Since 2013 <span className="confirm-tag">[CONFIRM START YEAR]</span>, I have built a disciplined practice in Jalandhar supported by senior accounting and legal-commerce professionals who handle both domestic Indian compliance and international client engagements—including Canadian firms.
              </p>

              <div className="card card-tint">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                  <PlayCircle size={20} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  <span>2-Minute Leadership &amp; Practice Intro Video</span>
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                  Video slot ready for CA Rashmi Kathpal’s recorded welcome introducing her credentials, international team capabilities, and mentorship philosophy.{' '}
                  <span className="confirm-tag">[SUPPLY INTRO VIDEO / YOUTUBE URL]</span>
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Link href="/about/" className="btn btn-outline">
                    <span>Full credentials &amp; story</span>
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

      {/* Section 5: Team Achievements & Software Depth */}
      <TeamSection surface="tint" />

      {/* Section 6: Upcoming Global 1-to-1 Chapter Expert Platform */}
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
                Extending our practice standards globally, I am building a curated marketplace for <strong>US CPA, CPA Australia, CPA Canada, CFA, and US CMA</strong> candidates—connecting learners 1-to-1 for one hour with vetted specialists who practise and master that exact chapter.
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
              <h3 style={{ fontSize: '1.25rem' }}>How the upcoming global platform works</h3>
              <ul style={{ display: 'grid', gap: '0.875rem', color: 'var(--color-on-navy-muted)', fontSize: '0.9375rem' }}>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)', flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Targeted 1-to-1 sessions:</strong> Resolve dense chapters like US GAAP Leases, Consolidation, Derivatives, or Entity Tax in 60 focused minutes.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <Users size={18} aria-hidden="true" style={{ color: 'var(--color-on-navy-gold)', flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Practitioner-led vetting:</strong> Qualified CPAs, CAs, CFAs, and CMAs teach only 1–2 signature chapters they excel at.</span>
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

      {/* Section 7: The Academy Corner — Local Part-Time Coaching & Teaching Method */}
      <section className="section section-paper" id="academy-corner">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">
              <BookOpen size={17} aria-hidden="true" />
              <span>The Academy Corner · Part-Time Local Coaching</span>
            </span>
            <h2>Part-time CA &amp; Commerce coaching in Jalandhar and live online</h2>
            <p className="section-lead">
              Alongside full-time practice, I personally teach select part-time batches for CA Foundation, CA Intermediate, and CBSE Class 11–12 Accountancy, Economics &amp; Business Studies—focused on concept clarity, structured notes, and regular tests.
            </p>
          </div>

          <div className="grid-4">
            {localCoachingCourses.map((course) => (
              <article key={course.slug} className="card card-interactive">
                <span className="badge badge-blue">{course.category}</span>
                <h3 style={{ fontSize: '1.1875rem' }}>{course.shortTitle}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{course.audience}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link href={`/courses/${course.slug}/`} className="btn btn-outline" style={{ width: '100%' }}>
                    <span>Syllabus &amp; batch info</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="card card-tint">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Five Standards Across Every Batch</h3>
              <Link href="/courses/" style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>View all courses &amp; ICAI scheme</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid-3">
              {teachingMethodPillars.slice(0, 3).map((p) => (
                <div key={p.number} style={{ display: 'grid', gap: '0.25rem' }}>
                  <strong style={{ color: 'var(--color-navy)', fontSize: '0.9375rem' }}>
                    {p.number}. {p.title}
                  </strong>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Students Mentored (Compact Community Showcase) */}
      <StudentsSection surface="tint" />

      {/* Section 9: Verified Results & Reviews */}
      <section className="section section-surface" id="results">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          <div>
            <div className="section-header">
              <span className="section-kicker">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>Verified Results Policy</span>
              </span>
              <h2>Exam outcomes published only with written consent</h2>
              <p className="section-lead">
                We never publish unverified percentages, anonymous toppers, or blanket pass claims. Every student milestone published includes exam, year, attempt, and signed permission.
              </p>
            </div>

            <div className="grid-2">
              {resultSlots.slice(0, 2).map((res) => (
                <article key={res.id} className="card">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span className="badge badge-teal">{res.exam}</span>
                    <span className="confirm-tag">{res.confirmed ? 'Verified' : '[CONFIRM WITH RASHMI]'}</span>
                  </div>
                  <h3 style={{ fontSize: '1.125rem' }}>{res.studentLabel}</h3>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink)' }}>{res.highlight}</p>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                    <strong>Year:</strong> {res.year} · <strong>Attempt:</strong> {res.attempt}
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-ink-muted)' }}>
                {siteConfig.compliance.resultsDisclaimer}
              </p>
              <Link href="/results/" className="btn btn-outline">
                <span>View Results &amp; Verification Policy</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div id="testimonials" style={{ paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
            <div className="section-header">
              <span className="section-kicker">Reviews &amp; Feedback</span>
              <h2>Testimonials tagged by course</h2>
            </div>
            <TestimonialsShowcase />
          </div>
        </div>
      </section>

      {/* Section 10: Free Resources (Lead Magnet + YouTube + Blog) */}
      <section className="section section-tint" id="free-resources">
        <div className="container" style={{ display: 'grid', gap: '3rem' }}>
          <div>
            <div className="section-header">
              <span className="section-kicker">Free Resources</span>
              <h2>Roadmaps, revision sheets &amp; study articles</h2>
              <p className="section-lead">
                Download practical guides for US CPA / CPA Australia planning and CA Foundation preparation, or explore concept videos and articles.
              </p>
            </div>
            <LeadMagnetSection />
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              <h3>Latest YouTube Concept Lessons</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                Video slots ready for Rashmi’s official YouTube links <span className="confirm-tag">[CONFIRM YOUTUBE CHANNEL]</span>.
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
              <h3>Latest Articles &amp; Career Perspectives</h3>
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

      {/* Section 11: FAQs */}
      <section className="section section-paper" id="faq">
        <div className="container-narrow">
          <div className="section-header">
            <span className="section-kicker">Frequently Asked Questions</span>
            <h2 id="home-faq-heading">Questions from businesses, parents &amp; students</h2>
          </div>
          <FaqAccordion items={generalFaqs} labelId="home-faq-heading" />
        </div>
      </section>

      {/* Section 12: Final Call to Action with Contact Details */}
      <section className="section section-surface" id="final-cta">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Connect with CA Rashmi Kathpal &amp; her team</h2>
              <p className="section-lead">
                Reach out for international or domestic accounting collaboration, global CPA/CA mentoring, or a part-time coaching demo in Jalandhar.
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
