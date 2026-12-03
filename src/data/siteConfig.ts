export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function assetPath(p: string): string {
  if (!p.startsWith('/')) return `${basePath}/${p}`;
  return `${basePath}${p}`;
}

export const siteConfig = {
  brandName: 'CA Rashmi Kathpal',
  instituteName: 'Rashmi Kathpal Commerce Institute',
  moniker: 'Accounts Expert',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://carashmikathpal.com',
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  contact: {
    phoneDisplay: '+91 96462 00266',
    phoneHref: 'tel:+919646200266',
    whatsappNumber: '919646200266',
    whatsappDisplay: '+91 96462 00266 [CONFIRM ACTIVE WHATSAPP WITH RASHMI]',
    email: 'carashmikathpal@gmail.com',
    professionalEmailPlaceholder: 'hello@carashmikathpal.com [CONFIRM DOMAIN EMAIL WITH RASHMI]',
    addressShort: 'Krishna Nagar, Jalandhar, Punjab, India',
    addressFull:
      'Rashmi Kathpal Commerce Institute, Krishna Nagar, Jalandhar, Punjab 144001 [CONFIRM EXACT BUILDING/LANE NUMBER WITH RASHMI]',
    hours: 'Monday to Saturday, 9:00 AM – 7:00 PM IST [CONFIRM TIMINGS WITH RASHMI]',
    mapsUrl: 'https://maps.google.com/?q=Krishna+Nagar,+Jalandhar,+Punjab',
  },
  announcement: {
    dateLabel: 'Practice & Advisory',
    text: 'CA Rashmi Kathpal (CA, US CPA, CPA Australia) · Accepting domestic & international accounting, CPA & advisory engagements [CONFIRM AVAILABILITY]',
    ctaLabel: 'Request consultation',
    ctaHref: '/contact/#business-enquiry',
  },
  social: {
    facebook: {
      label: 'Facebook',
      url: 'https://www.facebook.com/carashmi.kathpal',
      confirmed: true,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rashmi-kathpal-5775421a7',
      confirmed: true,
    },
    youtube: {
      label: 'YouTube [CONFIRM CHANNEL URL WITH RASHMI]',
      url: '/learn/#youtube-lessons',
      confirmed: false,
    },
    instagram: {
      label: 'Instagram [CONFIRM HANDLE WITH RASHMI]',
      url: '/contact/',
      confirmed: false,
    },
  },
  forms: {
    businessEndpoint: process.env.NEXT_PUBLIC_BUSINESS_FORM_ENDPOINT || '',
    enquiryEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT || '',
    waitlistEndpoint: process.env.NEXT_PUBLIC_PLATFORM_WAITLIST_ENDPOINT || '',
    teacherApplyEndpoint: process.env.NEXT_PUBLIC_TEACHER_APPLY_ENDPOINT || '',
    leadMagnetEndpoint: process.env.NEXT_PUBLIC_LEAD_MAGNET_ENDPOINT || '',
  },
  compliance: {
    resultsDisclaimer: 'Results are individual; outcomes vary.',
    nonAffiliationStatement:
      'CA Rashmi Kathpal and Rashmi Kathpal Commerce Institute operate as an independent education and mentoring practice. We are not affiliated with, endorsed by, or sponsored by ICAI, AICPA, NASBA, CPA Australia, CPA Canada, CFA Institute, or IMA.',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
