export interface EthicsPromise {
  id: string;
  title: string;
  description: string;
  icon: 'lock' | 'scale' | 'eye' | 'check' | 'clock' | 'book';
}

export interface WorkingStep {
  step: string;
  title: string;
  description: string;
}

export interface EthicsSlide {
  number: number;
  kicker: string;
  title: string;
  lead: string;
  bullets: string[];
  footnote?: string;
}

export const ethicsMetrics = [
  { value: '6', label: 'Lead accounting professionals (with dedicated subordinates)' },
  { value: '39+', label: 'Years of combined hands-on accounting experience' },
  { value: '3', label: 'Team members pairing accounting with an LL.B' },
  { value: '8', label: 'Accounting & law-practice software platforms' },
] as const;

export const ethicsPromises: EthicsPromise[] = [
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    description: 'Your books and client records are private. We use them only to do your work.',
    icon: 'lock',
  },
  {
    id: 'accuracy',
    title: 'Accuracy over speed',
    description: 'We would rather be right than fast. Numbers are reconciled before we report them.',
    icon: 'scale',
  },
  {
    id: 'honest-reporting',
    title: 'Honest reporting',
    description: 'We report what the books show, including what is uncomfortable.',
    icon: 'eye',
  },
  {
    id: 'compliance',
    title: 'Compliance',
    description: 'We follow the standards and laws that apply, in India and abroad.',
    icon: 'check',
  },
  {
    id: 'reliability',
    title: 'Reliability',
    description: 'We agree timelines honestly, keep them, and own our mistakes.',
    icon: 'clock',
  },
  {
    id: 'always-learning',
    title: 'Always learning',
    description: 'Rules and software change, so the team keeps learning.',
    icon: 'book',
  },
];

export const workingSteps: WorkingStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'We learn how your business runs, which software you use, and what you need reported.',
  },
  {
    step: '02',
    title: 'Record',
    description: 'Transactions are entered in your system and matched to supporting documents.',
  },
  {
    step: '03',
    title: 'Review',
    description: 'Work is checked before it is shared, and questions are raised with you early.',
  },
  {
    step: '04',
    title: 'Report',
    description: 'You receive clear, timely reports and a named team member who answers questions.',
  },
];

export const ethicsSlides: EthicsSlide[] = [
  {
    number: 1,
    kicker: 'CA Rashmi Kathpal | Accounting Team',
    title: 'Our Ethics',
    lead: 'The standards, the people and the working habits behind every set of books we handle.',
    bullets: [
      'Built on Confidentiality, Accuracy over Speed, and Honest Compliance.',
      'Structured delivery across Indian, Canadian, and international accounting workflows.',
    ],
  },
  {
    number: 2,
    kicker: 'Slide 2 · Six People, One Standard',
    title: 'Behind every set of books is a team that treats your numbers with care',
    lead: 'Six accounting professionals work across Indian, foreign and Canadian accounting, with clear roles and years of hands-on experience.',
    bullets: [
      '6 lead accounting professionals supported by dedicated subordinates.',
      '39+ years of combined experience across domestic and international books.',
      '3 team leads pair accounting with an LL.B, working across 8 core software platforms.',
    ],
  },
  {
    number: 3,
    kicker: 'Slide 3 · Core Standards',
    title: 'Six promises we keep',
    lead: 'Every engagement—domestic or cross-border—is governed by six non-negotiable standards.',
    bullets: [
      'Confidentiality & Privacy: Client records are private and used strictly for your engagement.',
      'Accuracy Over Speed & Honest Reporting: Reconciled numbers reported transparently, including uncomfortable findings.',
      'Compliance, Reliability & Always Learning: Following Indian and international laws while keeping timelines and upgrading skills.',
    ],
  },
  {
    number: 4,
    kicker: 'Slide 4 · Team Workflow',
    title: 'How we work: four steps',
    lead: 'Questions are raised early, and mistakes are owned and fixed.',
    bullets: [
      '1. Understand — Learn how your business runs, your software, and reporting needs.',
      '2. Record — Enter transactions in your system matched to supporting documents.',
      '3. Review — Check work before sharing and raise questions early.',
      '4. Report — Deliver clear, timely reports with a named team member for questions.',
    ],
  },
  {
    number: 5,
    kicker: 'Slide 5 · Meet the Team (1 of 2)',
    title: 'Lead members: Akarshit, Jaspreet Kaur & Ratika',
    lead: 'Each lead member directs dedicated subordinates and works on their own laptops, infrastructure, and technologies.',
    bullets: [
      'Akarshit — Accounts Manager (Canadian Firm), 3 years leading international bookkeeping & systems.',
      'Jaspreet Kaur — Accounting Specialist (B.Com, LL.B), 5 years across Indian & foreign accounting.',
      'Ratika — Manager, Accounting & Client Operations (M.Com, LL.B), 7 years leading operations.',
    ],
  },
  {
    number: 6,
    kicker: 'Slide 6 · Meet the Team (2 of 2)',
    title: 'Lead members: Seema, Vandna Rani & Sapna Rani',
    lead: 'Deep continuity across senior domestic practice and Canadian client engagements.',
    bullets: [
      'Seema — Accounting Specialist (B.Com, LL.B), 6 years across Indian & foreign accounting.',
      'Vandna Rani — Senior Accounting Associate (B.A.), 15 years of senior accounting practice.',
      'Sapna Rani — Accounting & Canadian Client Associate (M.Com), 3 years 6 months with a Canadian firm.',
    ],
  },
  {
    number: 7,
    kicker: 'Slide 7 · Experience & Tools',
    title: 'Software expertise & specialization',
    lead: 'Practical team proficiency across Indian, Canadian, and legal-practice accounting tools.',
    bullets: [
      'Software Expertise: IDEA, Genius, Tally, Catpro, QuickBooks, Clio, LEAP & uLaw.',
      'Specializations: International bookkeeping, Indian & foreign accounting, senior practice, and Canadian client support.',
    ],
  },
  {
    number: 8,
    kicker: 'Slide 8 · Our Commitment',
    title: 'Accurate books. Honest reporting.',
    lead: 'Your information kept private. Talk to the team about your accounting needs at carashmikathpal.com.',
    bullets: [
      'Own laptops, secure infrastructure, and named accountability on every client file.',
      'Download the full PowerPoint deck below or submit an enquiry for your business.',
    ],
  },
];
