import type { Metadata } from 'next';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BusinessEnquiryForm } from '@/components/BusinessEnquiryForm';
import { CourseEnquiryForm } from '@/components/CourseEnquiryForm';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Contact & Business Consultation | CA Rashmi Kathpal (CA, US CPA, CPA Australia)',
  description:
    'Connect with CA Rashmi Kathpal for domestic and international CA, US CPA, CPA Australia, Canadian accounting, or advisory engagements—or book a part-time coaching demo in Jalandhar.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact CA Rashmi Kathpal — Business Consultation & Practice Office',
    description:
      'Submit a CA / CPA accounting work enquiry or connect directly via WhatsApp (+91 96462 00266).',
    url: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Contact &amp; Consultations</span>
            <h1>Connect with CA Rashmi Kathpal &amp; her practice team</h1>
            <p className="section-lead">
              For domestic or overseas accounting, US CPA, CPA Australia, Canadian firm support, or Indian CA advisory, submit the business enquiry form below.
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
                          href={buildWhatsAppUrl("Hello CA Rashmi Kathpal, our business would like to discuss CA / CPA accounting services.")}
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
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Practice Office</dt>
                      <dd style={{ margin: 0, color: 'var(--color-ink-muted)' }}>{siteConfig.contact.addressFull}</dd>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Clock size={18} aria-hidden="true" style={{ color: 'var(--color-brand-blue)', flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <dt style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Office Hours</dt>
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

            <div className="card" id="business-enquiry">
              <span className="badge badge-blue">For Businesses &amp; Overseas Firms</span>
              <h2 style={{ marginTop: '0.25rem' }}>Business, CA &amp; CPA Work Enquiry</h2>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                Tell us your jurisdiction, accounting software, and project scope to schedule an introductory discussion with CA Rashmi Kathpal.
              </p>
              <BusinessEnquiryForm formId="contact-business-enquiry-form" source="contact_business" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface" id="student-demo-enquiry">
        <div className="container-narrow">
          <div className="card">
            <span className="badge badge-gold">The Academy Corner · Part-Time Coaching</span>
            <h2 style={{ marginTop: '0.25rem' }}>Student &amp; Parent Coaching Enquiry</h2>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', marginBottom: '0.5rem' }}>
              Looking for part-time CA Foundation, CA Intermediate, or Class 11–12 CBSE batches in Jalandhar or live online? Request a free demo here.
            </p>
            <CourseEnquiryForm
              formId="contact-page-enquiry-form"
              initialCourse="CA Foundation"
              source="contact_page"
            />
          </div>
        </div>
      </section>
    </>
  );
}
