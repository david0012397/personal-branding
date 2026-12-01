import type { Metadata } from 'next';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CourseEnquiryForm } from '@/components/CourseEnquiryForm';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Contact & Book a Free Demo | CA Rashmi Kathpal (Jalandhar & Online)',
  description:
    'Visit Rashmi Kathpal Commerce Institute in Krishna Nagar, Jalandhar or connect on WhatsApp (+91 96462 00266) to book a free demo for CA Foundation, CA Inter or Class 11–12 Commerce.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact CA Rashmi Kathpal — Krishna Nagar, Jalandhar',
    description:
      'Call, WhatsApp, or book a free demo lecture for CA Foundation, CA Intermediate, Class 11–12 CBSE & Global Certifications.',
    url: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Contact &amp; Admissions</span>
            <h1>Speak directly with CA Rashmi Kathpal’s team</h1>
            <p className="section-lead">
              Book a free demo lecture, confirm current batch timings in Krishna Nagar, Jalandhar, or ask which course track fits your school/college schedule.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="card">
                <h2>Direct Contact Channels</h2>
                <dl style={{ margin: 0, display: 'grid', gap: '1rem', fontSize: '0.9375rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Phone size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Call</dt>
                      <dd style={{ margin: 0 }}>
                        <a href={siteConfig.contact.phoneHref} style={{ fontWeight: 700 }}>
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <MessageCircle size={18} aria-hidden="true" style={{ color: 'var(--color-teal-accessible)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>WhatsApp</dt>
                      <dd style={{ margin: 0, display: 'grid', gap: '0.35rem' }}>
                        <span>{siteConfig.contact.whatsappDisplay}</span>
                        <a
                          href={buildWhatsAppUrl("Namaste Rashmi Ma'am, I'd like details about classes and demo timings.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp"
                          style={{ width: 'fit-content' }}
                        >
                          <MessageCircle size={16} aria-hidden="true" />
                          <span>Start WhatsApp chat</span>
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Mail size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Email</dt>
                      <dd style={{ margin: 0 }}>
                        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--color-ink-muted)', marginTop: '0.25rem' }}>
                          Recommended domain email: {siteConfig.contact.professionalEmailPlaceholder}
                        </div>
                      </dd>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <MapPin size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Institute Address</dt>
                      <dd style={{ margin: 0, color: 'var(--color-ink-muted)' }}>{siteConfig.contact.addressFull}</dd>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Clock size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Counselling &amp; Office Hours</dt>
                      <dd style={{ margin: 0, color: 'var(--color-ink-muted)' }}>{siteConfig.contact.hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong>Krishna Nagar, Jalandhar Map</strong>
                  <a
                    href={siteConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}
                  >
                    <span>Directions</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  title="Map of Krishna Nagar, Jalandhar, Punjab"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.5650%2C31.3090%2C75.5880%2C31.3260&layer=mapnik"
                  width="600"
                  height="320"
                  loading="lazy"
                  style={{ width: '100%', height: '300px', border: 0 }}
                />
                <div style={{ padding: '0.75rem 1.25rem', fontSize: '0.8125rem', color: 'var(--color-ink-muted)', backgroundColor: 'var(--color-surface-tint)' }}>
                  <span className="confirm-tag">[CONFIRM EXACT GOOGLE BUSINESS PIN WITH RASHMI]</span> Showing Krishna Nagar, Jalandhar general area.
                </div>
              </div>
            </div>

            <div className="card">
              <h2 style={{ marginBottom: '0.5rem' }}>Course Enquiry &amp; Free Demo Form</h2>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', marginBottom: '0.5rem' }}>
                Select your course below and tell us your city and current class/attempt.
              </p>
              <CourseEnquiryForm
                formId="contact-page-enquiry-form"
                initialCourse="CA Foundation"
                source="contact_page"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
