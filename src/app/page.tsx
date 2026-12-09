import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileSpreadsheet,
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
import { credentialsTimeline } from '@/data/socialProof';
import { AreasOfExpertiseSection } from '@/components/AreasOfExpertiseSection';
import { BusinessEnquiryForm } from '@/components/BusinessEnquiryForm';
import { BlogsSection } from '@/components/BlogsSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaButtons, HeroButtons } from '@/components/HomeClientSections';
import { JsonLd, getFaqSchema, getHomeWebPageSchema } from '@/components/JsonLd';
import { MomentsOfRecognitionSection } from '@/components/MomentsOfRecognitionSection';
import { OurEthicsSection } from '@/components/OurEthicsSection';
import { TeamSection } from '@/components/TeamSection';

export const metadata: Metadata = {
  title: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia | Climate Reporting & Advisory',
  description:
    'Portfolio of CA Rashmi Kathpal (CA, US CPA, CPA Australia) in Model Town, Jalandhar—specializing in Climate Disclosure, Climate Reporting, US/Canadian/Australian accounting, Virtual CFO, and part-time CA mentorship.',
  keywords: [
    'CA Rashmi Kathpal',
    'Climate Disclosure',
    'Climate Reporting',
    'Sustainability Reporting',
    'Assurance Prep',
    'Virtual CFO',
    'Chartered Accountant Model Town Jalandhar',
    'US CPA CPA Australia',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia',
    description:
      'Specialists in Climate Disclosure and Climate Reporting, backed by strong accounting, Virtual CFO, and cross-border CA/CPA operations.',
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
    label: 'Active accounting practice & leadership',
  },
  {
    value: '3–15 Years Team Depth',
    label: 'Indian & foreign accounting, Canadian firm experience & Catpro, Tally, QuickBooks, Marg, Busy',
  },
];

const practiceServices = [
  {
    icon: Globe2,
    badge: 'US GAAP · US CPA',
    title: 'US Accounting, Bookkeeping & CPA Support',
    detail:
      'Structured financial reporting, month-end close, reconciliations, and US GAAP-aligned schedules led by a licensed US CPA.',
  },
  {
    icon: Briefcase,
    badge: 'Canada · Foreign Firms',
    title: 'Canadian & Overseas Firm Accounting',
    detail:
      'Experienced team members who have worked directly with Canadian accounting firms across QuickBooks and Catpro workflows.',
  },
  {
    icon: FileSpreadsheet,
    badge: 'IFRS · AASB · CPA Australia',
    title: 'IFRS & Cross-Border Financial Reporting',
    detail:
      'Clear accounting policies, group consolidation schedules, and management reporting aligned to CPA Australia / IFRS standards.',
  },
  {
    icon: ShieldCheck,
    badge: 'India · CA & LL.B Team',
    title: 'Indian CA Advisory, GST & Statutory Compliance',
    detail:
      'End-to-end Indian accounting, Tally, Marg & Busy bookkeeping, tax preparation, and legal-commerce compliance with LL.B-backed specialists.',
  },
];

export default function HomePage() {
  const localCoachingCourses = courses.filter((c) => c.slug !== 'ca-final' && c.slug !== 'global-certifications');

  return (
    <>
      <JsonLd data={getHomeWebPageSchema()} />
      <JsonLd data={getFaqSchema(generalFaqs)} />

      {/* 1. Hero — Executive Portfolio Identity */}
      <section className="hero-section fade-enter">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>CA Rashmi Kathpal — Chartered Accountant, US CPA &amp; CPA Australia</h1>

            <p className="hero-promise">
              I lead an international and domestic accounting practice backed by triple global credentials and an experienced team—helping businesses across India, Canada, the US, and Australia build reliable financial systems.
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
                <span>India · Canada · US · Australia</span>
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
              <span>Practice since 2013</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Authority Strip */}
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

      {/* 3. Practice & Advisory Services for Businesses */}
      <section className="section section-paper" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Practice &amp; Advisory Capabilities</span>
            <h2>Cross-border accounting, CPA &amp; CA services for growing businesses</h2>
            <p className="section-lead">
              Whether you are a Canadian or US accounting firm needing dependable offshore execution or a business seeking multi-jurisdiction clarity, our team works directly inside your preferred accounting stack.
            </p>
          </div>

          <div className="grid-2">
            {practiceServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <article key={svc.title} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="badge badge-blue">{svc.badge}</span>
                    <Icon size={20} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.9375rem' }}>{svc.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Areas of Expertise Section — Starts */}
      <AreasOfExpertiseSection surface="tint" />
      {/* Areas of Expertise Section — Ends */}

      {/* 4. Rashmi's Achievements & Credentials */}
      <section className="section section-surface" id="meet-rashmi">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">Achievements &amp; Leadership</span>
              <h2>Triple-qualified authority built through active practice</h2>
              <p style={{ color: 'var(--color-ink)' }}>
                Clearing Chartered Accountancy (ICAI), US CPA, and CPA Australia required mastering Indian Accounting Standards (Ind AS/AS), US GAAP, and IFRS/AASB across real financial reporting, taxation, and corporate compliance.
              </p>
              <p style={{ color: 'var(--color-ink-muted)' }}>
                Since 2013, I have built a seasoned practice in Jalandhar supported by senior accounting and legal-commerce professionals handling both Indian compliance and international client engagements—including Canadian firms.
              </p>

              <div className="card card-tint">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                  <PlayCircle size={20} aria-hidden="true" style={{ color: 'var(--color-brand-blue)' }} />
                  <span>2-Minute Leadership &amp; Practice Intro Video</span>
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                  Explore CA Rashmi Kathpal’s credentials, ICAI speaking engagements, and the standards behind her advisory and mentoring practice.
                </p>
                <div>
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
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{step.title}</div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 4b. Moments of Recognition & Achievements */}
      <MomentsOfRecognitionSection surface="paper" />

      {/* 5. Team Achievements & Software Stack */}
      <TeamSection surface="tint" />

      {/* 5b. Our Ethics & How Rashmi's Team Works */}
      <OurEthicsSection surface="paper" />

      {/* 6. Business & CA/CPA Work Enquiry Form (Core Portfolio Conversion) */}
      <section className="section section-surface" id="business-enquiry">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">Work With CA Rashmi Kathpal</span>
              <h2>Hire our CA &amp; CPA team for your business or firm</h2>
              <p className="section-lead">
                Need reliable US GAAP, Canadian, IFRS, or Indian CA accounting, bookkeeping, or advisory support? Share your scope below and Rashmi’s office will respond directly.
              </p>

              <ul style={{ display: 'grid', gap: '0.75rem', color: 'var(--color-ink)' }}>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                  <span>Direct oversight by a triple-qualified <strong>CA, US CPA &amp; CPA Australia</strong>.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                  <span>Experienced team with <strong>3 to 15 years</strong> in Indian, foreign, and Canadian firm accounting.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                  <span>Ready on <strong>Catpro, Tally, QuickBooks, Marg, and Busy</strong>.</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <BusinessEnquiryForm formId="home-business-enquiry-form" source="home_business" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Global 1-to-1 Chapter Platform Initiative */}
      <section className="section section-navy" data-surface="navy" id="platform-teaser">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="section-kicker">
                <Sparkles size={17} aria-hidden="true" />
                <span>Global Initiative — 1-to-1 Chapter Expert Platform</span>
              </span>
              <h2>One tough chapter. One focused hour. One verified specialist.</h2>
              <p>
                Alongside her practice, Rashmi is building a global 1-to-1 marketplace for <strong>US CPA, CPA Australia, CPA Canada, CFA, and US CMA</strong> candidates—pairing learners with practicing specialists for single-chapter mastery.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link href="/platform/#student-waitlist" className="btn btn-gold">
                  <span>Join waitlist</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/platform/#teach-on-platform" className="btn btn-outline">
                  <span>Partner as an expert</span>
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
                gap: '0.875rem',
                color: 'var(--color-on-navy-muted)',
                fontSize: '0.9375rem',
              }}
            >
              <h3 style={{ fontSize: '1.1875rem' }}>Independent Global Standards</h3>
              <p>
                Qualified CPAs, CAs, CFAs, and CMAs apply to teach only 1–2 signature chapters they handle in real practice.
              </p>
              <p style={{ fontSize: '0.8125rem' }}>{siteConfig.compliance.nonAffiliationStatement}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. Blogs: Facts & Myths, Bookkeeping Stories & Banking Insights */}
      <BlogsSection surface="paper" />

      {/* 8. 10% Compact Section: The Academy Corner (Part-Time Local Coaching & Students) */}
      <section className="section section-surface" id="academy-corner">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-kicker">
                <BookOpen size={17} aria-hidden="true" />
                <span>The Academy Corner · Part-Time Local Coaching</span>
              </span>
              <h2>Part-time CA &amp; Commerce mentorship in Jalandhar</h2>
              <p className="section-lead">
                Alongside her advisory practice, Rashmi mentors select part-time CA Foundation, CA Intermediate, and Class 11–12 Commerce batches in Model Town, Jalandhar and online.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
              <Link href="/courses/" className="btn btn-outline">
                <span>View all courses</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/courses/#students" className="btn btn-outline">
                <span>Our students</span>
              </Link>
              <Link href="/results/" className="btn btn-outline">
                <span>Results &amp; reviews</span>
              </Link>
              <Link href="/learn/" className="btn btn-outline">
                <span>Free guides</span>
              </Link>
            </div>
          </div>

          <div className="grid-4">
            {localCoachingCourses.map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}/`}
                className="card card-interactive"
                style={{ textDecoration: 'none', padding: 'var(--space-4)' }}
              >
                <span className="badge badge-blue">{course.category}</span>
                <strong style={{ color: 'var(--color-navy)', fontSize: '1.0625rem' }}>{course.shortTitle}</strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-ink-muted)' }}>{course.mode}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CA, CPA & Academy Q&A */}
      <section className="section section-paper" id="faq">
        <div className="container-narrow">
          <div className="section-header">
            <span className="section-kicker">CA &amp; CPA Q&amp;A</span>
            <h2 id="home-faq-heading">Common questions for CA, CPA &amp; advisory clients</h2>
          </div>
          <FaqAccordion items={generalFaqs} labelId="home-faq-heading" />
        </div>
      </section>

      {/* 10. Final Call to Action with Office Details */}
      <section className="section section-surface" id="final-cta">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <h2>Partner with CA Rashmi Kathpal &amp; her team</h2>
              <p className="section-lead">
                Reach out for US CPA, Canadian, IFRS, or Indian CA engagements—or connect with our office in Model Town, Jalandhar.
              </p>
              <FinalCtaButtons />
            </div>

            <div className="card card-tint">
              <h3>Office &amp; Direct Contact</h3>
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
                    <dd style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.75rem', alignItems: 'center' }}>
                      <a href={siteConfig.contact.phoneHref} style={{ fontWeight: 700 }}>
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <span aria-hidden="true" style={{ color: 'var(--color-ink-muted)' }}>·</span>
                      <a href={siteConfig.contact.secondaryPhoneHref} style={{ fontWeight: 700 }}>
                        {siteConfig.contact.secondaryPhoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                  <Mail size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0 }} />
                  <div>
                    <dt className="visually-hidden">Email</dt>
                    <dd style={{ margin: 0 }}>
                      <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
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
