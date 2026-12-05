import type { TeamMember } from '@/types/content';

export const teamSoftwareStack = [
  { name: 'Catpro', logoPath: '/images/software/catpro.svg', alt: 'Catpro accounting software' },
  { name: 'Tally', logoPath: '/images/software/tally.svg', alt: 'Tally accounting software' },
  { name: 'QuickBooks', logoPath: '/images/software/quickbooks.svg', alt: 'QuickBooks accounting software' },
  { name: 'Marg', logoPath: '/images/software/marg.svg', alt: 'Marg ERP accounting software' },
  { name: 'Busy', logoPath: '/images/software/busy.svg', alt: 'Busy accounting software' },
] as const;

/**
 * Team profiles supplied for CA Rashmi Kathpal's practice & institute.
 * Note: 8 portrait photos were uploaded for 6 profile descriptions; confirm exact
 * photo-to-name pairing and the 6th team member's name with Rashmi.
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
    confirmNote: '[CONFIRM PHOTO MATCH]',
  },
  {
    id: 'ratika',
    name: 'Ratika',
    role: 'Senior Accounting Specialist',
    qualification: 'M.Com, LL.B',
    experience: '7 Years in Accounting',
    specialization: 'Indian & Foreign Accounting',
    photoPath: '/images/team/member-2.webp',
    photoAlt: 'Ratika — Senior Accounting Specialist at Rashmi Kathpal team',
    confirmNote: '[CONFIRM PHOTO MATCH]',
  },
  {
    id: 'seema',
    name: 'Seema',
    role: 'Accounting Specialist',
    qualification: 'B.Com, LL.B',
    experience: '6 Years in Accounting',
    specialization: 'Indian & Foreign Accounting',
    photoPath: '/images/team/member-3.webp',
    photoAlt: 'Seema — Accounting Specialist at Rashmi Kathpal team',
    confirmNote: '[CONFIRM PHOTO MATCH]',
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
    confirmNote: '[CONFIRM PHOTO MATCH]',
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
    confirmNote: '[CONFIRM PHOTO MATCH]',
  },
  {
    id: 'accounts-manager-canadian',
    name: 'Accounts Manager [CONFIRM NAME]',
    role: 'Accounts Manager — Canadian Firm',
    qualification: 'Graduation',
    experience: '3 Years as Accounts Manager (Canadian Firm)',
    specialization: 'International Bookkeeping & Accounting Systems',
    photoPath: '/images/team/member-8.webp',
    photoAlt: 'Accounts Manager with Canadian firm experience at Rashmi Kathpal team',
    software: ['Catpro', 'Tally', 'QuickBooks', 'Marg', 'Busy'],
    confirmNote: '[CONFIRM NAME & PHOTO MATCH]',
  },
];

export const additionalTeamPhotos = [
  '/images/team/member-4.webp',
  '/images/team/member-5.webp',
];
