import React from 'react';
import { siteConfig } from '@/data/siteConfig';
import type { CourseItem, FAQItem } from '@/types/content';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getGlobalSchemas(): Record<string, unknown>[] {
  const sameAs = [
    siteConfig.social.facebook.url,
    siteConfig.social.linkedin.url,
  ];

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.siteUrl}/#website`,
    url: `${siteConfig.siteUrl}/`,
    name: `${siteConfig.brandName} — CA, US CPA & CPA Australia`,
    inLanguage: 'en',
    publisher: {
      '@id': `${siteConfig.siteUrl}/#institute`,
    },
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteConfig.siteUrl}/#rashmi-kathpal`,
    name: 'CA Rashmi Kathpal',
    alternateName: 'Accounts Expert',
    jobTitle: 'Chartered Accountant, US CPA, CPA Australia & Climate Reporting Advisor',
    description:
      'Founder of Rashmi Kathpal Commerce Institute in Model Town, Jalandhar. Triple-qualified CA, US CPA, and CPA Australia specializing in Climate Disclosure, Climate Reporting, international accounting, Virtual CFO, and CA/Commerce mentorship since 2013.',
    url: `${siteConfig.siteUrl}/about/`,
    image: `${siteConfig.siteUrl}/images/rashmi-kathpal.webp`,
    email: `mailto:${siteConfig.contact.email}`,
    telephone: ['+91-96462-00266', '+1-209-641-8913'],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Chartered Accountant (CA)' },
      { '@type': 'EducationalOccupationalCredential', name: 'US Certified Public Accountant (US CPA)' },
      { '@type': 'EducationalOccupationalCredential', name: 'CPA Australia' },
    ],
    knowsAbout: [
      'Climate Disclosure',
      'Climate Reporting',
      'Emissions Data',
      'Sustainability Reporting',
      'Assurance Prep',
      'Chartered Accountancy',
      'US GAAP',
      'IFRS',
      'Bookkeeping',
      'Client Accounting',
      'Virtual CFO',
      'Finance Operations',
    ],
    sameAs,
    worksFor: {
      '@id': `${siteConfig.siteUrl}/#institute`,
    },
  };

  const orgAndLocalSchema = {
    '@context': 'https://schema.org',
    '@type': ['AccountingService', 'EducationalOrganization', 'LocalBusiness'],
    '@id': `${siteConfig.siteUrl}/#institute`,
    name: siteConfig.brandName,
    alternateName: siteConfig.instituteName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/ca-rashmi-logo.png`,
    image: `${siteConfig.siteUrl}/images/rashmi-kathpal.webp`,
    telephone: ['+91-96462-00266', '+1-209-641-8913'],
    email: siteConfig.contact.email,
    foundingDate: '2013',
    founder: {
      '@id': `${siteConfig.siteUrl}/#rashmi-kathpal`,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Model Town',
      addressLocality: 'Jalandhar',
      addressRegion: 'Punjab',
      postalCode: '144003',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: ['Jalandhar', 'Punjab', 'India', 'Canada', 'United States', 'Australia'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Accounting, Climate Reporting & Advisory Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Climate Disclosure' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Climate Reporting' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Emissions Data & Sustainability Reporting' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Assurance Prep' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bookkeeping & Client Accounting' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Virtual CFO & Finance Operations' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'US CPA, Canadian & CPA Australia Advisory' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Indian CA Practice, Audit, GST & Tax' } },
      ],
    },
    sameAs,
  };

  return [websiteSchema, personSchema, orgAndLocalSchema];
}

export function getHomeWebPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteConfig.siteUrl}/#webpage`,
    url: `${siteConfig.siteUrl}/`,
    name: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia | Climate Reporting & Advisory',
    isPartOf: { '@id': `${siteConfig.siteUrl}/#website` },
    about: { '@id': `${siteConfig.siteUrl}/#rashmi-kathpal` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero-lead', '.expertise-featured-desc', '.faq-answer'],
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getCourseSchema(course: CourseItem): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    provider: {
      '@type': 'EducationalOrganization',
      name: siteConfig.instituteName,
      sameAs: siteConfig.siteUrl,
    },
    instructor: {
      '@type': 'Person',
      name: 'CA Rashmi Kathpal',
    },
    url: `${siteConfig.siteUrl}/courses/${course.slug}/`,
  };
}

export function getFaqSchema(items: Pick<FAQItem, 'question' | 'answer'>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
