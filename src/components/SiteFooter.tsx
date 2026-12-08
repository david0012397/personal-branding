'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { assetPath, siteConfig } from '@/data/siteConfig';
import { trackEvent } from '@/lib/analytics';

export function SiteFooter() {
  return (
    <footer className="site-footer" data-surface="navy">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  backgroundColor: 'var(--color-ivory)',
                  padding: '0.35rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <img
                  src={assetPath('/images/ca-rashmi-logo.webp')}
                  alt="CA Rashmi Kathpal emblem"
                  width={64}
                  height={28}
                  loading="lazy"
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-on-navy)' }}>
                  {siteConfig.brandName}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-navy-gold)' }}>
                  {siteConfig.instituteName}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9375rem', color: 'var(--color-on-navy-muted)' }}>
              Chartered Accountant, US CPA &amp; CPA Australia. Leading an international &amp; domestic accounting practice alongside part-time CA &amp; Commerce mentorship since 2013.
            </p>

            <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-on-navy-muted)' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-on-navy-gold)' }} />
                <span>{siteConfig.contact.addressFull}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--color-on-navy-gold)' }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.75rem', alignItems: 'center' }}>
                  <a
                    href={siteConfig.contact.phoneHref}
                    style={{ color: 'var(--color-on-navy)' }}
                    onClick={() => trackEvent('call_click', { location: 'footer' })}
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <span aria-hidden="true" style={{ opacity: 0.5 }}>·</span>
                  <a
                    href={siteConfig.contact.secondaryPhoneHref}
                    style={{ color: 'var(--color-on-navy)' }}
                    onClick={() => trackEvent('call_click', { location: 'footer_secondary' })}
                  >
                    {siteConfig.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--color-on-navy-gold)' }} />
                <a href={`mailto:${siteConfig.contact.email}`} style={{ color: 'var(--color-on-navy)' }}>
                  {siteConfig.contact.email}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <Clock size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-on-navy-gold)' }} />
                <span>{siteConfig.contact.hours}</span>
              </div>
              <div>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--color-on-navy-gold)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}
                >
                  <span>Open Krishna Nagar, Jalandhar on Google Maps</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Courses</h2>
            <ul className="footer-links">
              <li><Link href="/courses/ca-foundation/">CA Foundation (4 Papers)</Link></li>
              <li><Link href="/courses/ca-intermediate/">CA Intermediate (6 Papers)</Link></li>
              <li><Link href="/courses/ca-final/">CA Final Scheme &amp; IBS</Link></li>
              <li><Link href="/courses/class-11-commerce/">Class 11 CBSE Commerce</Link></li>
              <li><Link href="/courses/class-12-commerce/">Class 12 CBSE Commerce</Link></li>
              <li><Link href="/courses/global-certifications/">US CPA &amp; CPA Australia</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-links">
              <li><Link href="/about/">About CA Rashmi Kathpal</Link></li>
              <li><Link href="/#expertise">Our Expertise</Link></li>
              <li><Link href="/results/">Verified Results &amp; Reviews</Link></li>
              <li><Link href="/learn/">Free Guides, Blog &amp; Videos</Link></li>
              <li><Link href="/platform/">1-to-1 Chapter Platform Waitlist</Link></li>
              <li><Link href="/platform/#teach-on-platform">Teach on the Platform</Link></li>
              <li><Link href="/contact/">Contact &amp; Free Demo</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Connect &amp; Policies</h2>
            <ul className="footer-links">
              <li>
                <a href={siteConfig.social.linkedin.url} target="_blank" rel="noopener noreferrer">
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a href={siteConfig.social.facebook.url} target="_blank" rel="noopener noreferrer">
                  Facebook Page
                </a>
              </li>
              <li>
                <Link href={siteConfig.social.youtube.url}>
                  YouTube
                </Link>
              </li>
              <li>
                <Link href={siteConfig.social.instagram.url}>
                  Instagram
                </Link>
              </li>
              <li style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-on-navy-border)' }}>
                <Link href="/privacy-policy/">Privacy Policy</Link>
              </li>
              <li><Link href="/terms/">Terms of Use</Link></li>
              <li><Link href="/refund-policy/">Refund &amp; Batch Transfer Policy</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--color-on-navy-border)',
            display: 'grid',
            gap: '0.625rem',
            fontSize: '0.8125rem',
            color: 'var(--color-on-navy-muted)',
          }}
        >
          <p>{siteConfig.compliance.nonAffiliationStatement}</p>
          <p>
            {siteConfig.compliance.resultsDisclaimer} Student outcomes are published only with written student consent showing exam, year, and attempt.
          </p>
          <p>© {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.instituteName}, Krishna Nagar, Jalandhar.</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: 0 }}>
            Website Developed by{' '}
            <a
              href="https://lumm.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-on-navy-gold)', fontWeight: 600, textDecoration: 'underline' }}
            >
              LUMM
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
