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

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteConfig.siteUrl}/#rashmi-kathpal`,
    name: 'CA Rashmi Kathpal',
    alternateName: 'Accounts Expert',
    jobTitle: 'Chartered Accountant, US CPA, CPA Australia & Commerce Educator',
    description:
      'Founder of Rashmi Kathpal Commerce Institute in Jalandhar. Triple-qualified CA, US CPA, and CPA Australia teaching CA Foundation, CA Intermediate, and CBSE Class 11–12 Accountancy, Economics & Business Studies.',
    url: `${siteConfig.siteUrl}/about/`,
    image: `${siteConfig.siteUrl}/images/rashmi-kathpal.webp`,
    email: `mailto:${siteConfig.contact.email}`,
    telephone: ['+91-96462-00266', '+1-209-641-8913'],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Chartered Accountant (CA)' },
      { '@type': 'EducationalOccupationalCredential', name: 'US Certified Public Accountant (US CPA)' },
      { '@type': 'EducationalOccupationalCredential', name: 'CPA Australia' },
    ],
    sameAs,
    worksFor: {
      '@id': `${siteConfig.siteUrl}/#institute`,
    },
  };

  const orgAndLocalSchema = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${siteConfig.siteUrl}/#institute`,
    name: siteConfig.instituteName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/ca-rashmi-logo.png`,
    image: `${siteConfig.siteUrl}/images/rashmi-kathpal.webp`,
    telephone: ['+91-96462-00266', '+1-209-641-8913'],
    email: siteConfig.contact.email,
    founder: {
      '@id': `${siteConfig.siteUrl}/#rashmi-kathpal`,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Krishna Nagar',
      addressLocality: 'Jalandhar',
      addressRegion: 'Punjab',
      postalCode: '144001',
      addressCountry: 'IN',
    },
    areaServed: ['Jalandhar', 'Punjab', 'India'],
    sameAs,
  };

  return [personSchema, orgAndLocalSchema];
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
