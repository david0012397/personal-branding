import type { TeamMember } from '@/types/content';

export const teamSoftwareStack = [
  { name: 'IDEA', logoPath: '/images/software/idea.svg', alt: 'IDEA audit and accounting software' },
  { name: 'Genius', logoPath: '/images/software/genius.svg', alt: 'Genius tax and accounting software' },
  { name: 'Tally', logoPath: '/images/software/tally.svg', alt: 'Tally accounting software' },
  { name: 'Catpro', logoPath: '/images/software/catpro.svg', alt: 'Catpro accounting software' },
  { name: 'QuickBooks', logoPath: '/images/software/quickbooks.svg', alt: 'QuickBooks accounting software' },
  { name: 'Clio', logoPath: '/images/software/clio.svg', alt: 'Clio legal accounting software' },
  { name: 'LEAP', logoPath: '/images/software/leap.svg', alt: 'LEAP legal practice and trust accounting software' },
  { name: 'uLaw', logoPath: '/images/software/ulaw.svg', alt: 'uLaw legal accounting and compliance software' },
  { name: 'Marg', logoPath: '/images/software/marg.svg', alt: 'Marg ERP accounting software' },
  { name: 'Busy', logoPath: '/images/software/busy.svg', alt: 'Busy accounting software' },
] as const;

const sharedSoftwareExpertise = ['IDEA', 'Genius', 'Tally', 'Catpro', 'QuickBooks', 'Clio', 'LEAP', 'uLaw'];

/**
 * Team profiles supplied for CA Rashmi Kathpal's practice & institute.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'jaspreet-kaur',
    name: 'Jaspreet Kaur',
    role: 'Accounting Specialist',
    qualification: 'B.Com, LL.B',
    experience: '5 Years in Accounting',
    specialization: 'Indian & Foreign Accounting',
    photoPath: '/images/team/member-1.webp',
    photoAlt: 'Jaspreet Kaur — Accounting Specialist at Rashmi Kathpal team',
    software: sharedSoftwareExpertise,
  },
  {
    id: 'ratika',
    name: 'Ratika',
    role: 'Manager — Accounting & Client Operations',
    qualification: 'M.Com, LL.B',
    experience: '7 Years in Accounting',
    specialization: 'Indian & Foreign Accounting',
    photoPath: '/images/team/member-2.webp',
    photoAlt: 'Ratika — Manager at Rashmi Kathpal team',
    software: sharedSoftwareExpertise,
  },
  {
    id: 'seema',
    name: 'Seema',
    role: 'Accounting Specialist',
    qualification: 'B.Com, LL.B',
    experience: '6 Years in Accounting',
    specialization: 'Indian & Foreign Accounting',
    photoPath: '/images/team/member-4.webp',
    photoAlt: 'Seema — Accounting Specialist at Rashmi Kathpal team',
    software: sharedSoftwareExpertise,
  },
  {
    id: 'vandna-rani',
    name: 'Vandna Rani',
    role: 'Senior Accounting Associate',
    qualification: 'B.A.',
    experience: '15 Years in Accounting',
    specialization: 'Senior Accounting Practice',
    photoPath: '/images/team/member-6.webp',
    photoAlt: 'Vandna Rani — Senior Accounting Associate at Rashmi Kathpal team',
    software: sharedSoftwareExpertise,
  },
  {
    id: 'sapna-rani',
    name: 'Sapna Rani',
    role: 'Accounting & Canadian Client Associate',
    qualification: 'M.Com',
    experience: '3 Years + 6 Months (Canadian Firm)',
    specialization: 'Domestic & Canadian Accounting',
    photoPath: '/images/team/member-7.webp',
    photoAlt: 'Sapna Rani — Accounting Associate with Canadian firm experience',
    software: sharedSoftwareExpertise,
  },
  {
    id: 'accounts-manager-canadian',
    name: 'Akarshit',
    role: 'Accounts Manager — Canadian Firm',
    qualification: 'Graduation',
    experience: '3 Years as Accounts Manager (Canadian Firm)',
    specialization: 'International Bookkeeping & Accounting Systems',
    photoPath: '/images/team/member-8.webp',
    photoAlt: 'Akarshit — Accounts Manager with Canadian firm experience at Rashmi Kathpal team',
    software: sharedSoftwareExpertise,
  },
];

export const additionalTeamPhotos = [
  '/images/team/member-4.webp',
  '/images/team/member-5.webp',
];
