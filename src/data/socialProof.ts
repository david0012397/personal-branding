import type { ArticleItem, ResultSlot, TestimonialSlot } from '@/types/content';
import { assetPath } from './siteConfig';

export const trustMetrics = [
  {
    value: 'Since 2013',
    label: 'Teaching accountancy & commerce alongside active practice',
    confirmFlag: '[CONFIRM EXACT START YEAR WITH RASHMI]',
  },
  {
    value: '[CONFIRM COUNT]',
    label: 'Students mentored across CA & Class 11–12 batches',
    confirmFlag: '[CONFIRM VERIFIED NUMBER WITH RASHMI — NEVER INVENT]',
  },
  {
    value: '[CONFIRM VERIFIED PASSES]',
    label: 'Published strictly with exam, year, attempt & written student consent',
    confirmFlag: '[CONFIRM WITH RASHMI]',
  },
];

export const credentialsTimeline = [
  {
    title: 'Chartered Accountant (CA — ICAI)',
    year: '[CONFIRM YEAR WITH RASHMI]',
    detail:
      'Built deep grounding in Indian Accounting Standards, auditing, corporate laws, and practical client advisory.',
  },
  {
    title: 'Founded Rashmi Kathpal Commerce Institute',
    year: '2013 [CONFIRM WITH RASHMI]',
    detail:
      'Started teaching in Krishna Nagar, Jalandhar with a single goal: replace rote rules with genuine conceptual clarity.',
  },
  {
    title: 'US Certified Public Accountant (US CPA)',
    year: '[CONFIRM YEAR WITH RASHMI]',
    detail:
      'Mastered US GAAP, FAR, AUD, and REG—bringing international reporting clarity to both Indian CA students and global aspirants.',
  },
  {
    title: 'CPA Australia',
    year: '[CONFIRM YEAR WITH RASHMI]',
    detail:
      'Expanded global perspective across IFRS, AASB, and strategic management accounting across Asia-Pacific and global finance.',
  },
  {
    title: '1-to-1 Chapter Expert Platform (Building Next)',
    year: 'Waitlist Open',
    detail:
      'Designing a curated marketplace where candidates learn any single tough chapter 1-to-1 in one hour from a verified master of that chapter.',
  },
];

export const teachingMethodPillars = [
  {
    number: '01',
    title: 'Concept clarity before formulas',
    detail:
      'Before solving a single balance-sheet or partnership adjustment, we break down the economic event behind the journal entry so unfamiliar exam twists never throw you off.',
  },
  {
    number: '02',
    title: 'Live in-class & post-class doubt solving',
    detail:
      'Questions are resolved on the spot during lecture walkthroughs—plus dedicated doubt windows so shy students never carry confusion into the next chapter.',
  },
  {
    number: '03',
    title: 'Regular chapter & cumulative tests',
    detail:
      'Frequent timed unit tests checked on ICAI/CBSE step-marking standards show exactly where marks are leaking—working notes, narrations, or speed.',
  },
  {
    number: '04',
    title: 'Structured hand-crafted notes',
    detail:
      'Concise comparison charts, Schedule III formats, and revision sheets that pull textbook sprawl into clean, printable study companions.',
  },
  {
    number: '05',
    title: 'Timely syllabus completion',
    detail:
      'Each batch follows a fixed weekly pacing calendar that completes the syllabus well ahead of exam month, leaving real room for full mock tests and revision.',
  },
];

export const resultSlots: ResultSlot[] = [
  {
    id: 'res-ca-foundation',
    studentLabel: '[CONFIRM STUDENT NAME WITH WRITTEN CONSENT]',
    exam: 'CA Foundation',
    year: '[CONFIRM YEAR]',
    attempt: '[CONFIRM ATTEMPT — e.g., Sep / Jan / May]',
    highlight: '[CONFIRM VERIFIED SCORE / PAPER EXEMPTION WITH RASHMI]',
    consentNote: 'Written student consent on file: Pending confirmation',
    confirmed: false,
  },
  {
    id: 'res-ca-inter',
    studentLabel: '[CONFIRM STUDENT NAME WITH WRITTEN CONSENT]',
    exam: 'CA Intermediate',
    year: '[CONFIRM YEAR]',
    attempt: '[CONFIRM ATTEMPT — Group I / Group II]',
    highlight: '[CONFIRM VERIFIED SCORE / EXEMPTION IN ACCOUNTING WITH RASHMI]',
    consentNote: 'Written student consent on file: Pending confirmation',
    confirmed: false,
  },
  {
    id: 'res-class-12',
    studentLabel: '[CONFIRM STUDENT NAME WITH WRITTEN CONSENT]',
    exam: 'Class 12 CBSE Board',
    year: '[CONFIRM YEAR]',
    attempt: 'Annual Board Examination',
    highlight: '[CONFIRM ACCOUNTANCY / COMMERCE SCORE WITH RASHMI]',
    consentNote: 'Written student consent on file: Pending confirmation',
    confirmed: false,
  },
  {
    id: 'res-class-11',
    studentLabel: '[CONFIRM STUDENT NAME WITH WRITTEN CONSENT]',
    exam: 'Class 11 CBSE',
    year: '[CONFIRM YEAR]',
    attempt: 'Annual School Assessment',
    highlight: '[CONFIRM VERIFIED OUTCOME WITH RASHMI]',
    consentNote: 'Written student consent on file: Pending confirmation',
    confirmed: false,
  },
];

export const testimonialSlots: TestimonialSlot[] = [
  {
    id: 'test-ca-found-text',
    authorLabel: '[CONFIRM STUDENT NAME & CITY WITH RASHMI]',
    course: 'CA Foundation',
    format: 'Text',
    quote:
      '[CONFIRM APPROVED QUOTE WITH RASHMI — e.g., how Rashmi Ma’am’s journal-entry clarity and weekly mock tests helped them approach Paper 1 Accounting calmly.]',
    confirmed: false,
  },
  {
    id: 'test-class12-google',
    authorLabel: '[CONFIRM PARENT OR STUDENT NAME FROM GOOGLE REVIEW]',
    course: 'Class 12 CBSE',
    format: 'Google Review',
    quote:
      '[CONFIRM REAL GOOGLE REVIEW TEXT WITH RASHMI — include exact wording from Google Business Profile and permission to display.]',
    confirmed: false,
  },
  {
    id: 'test-ca-inter-video',
    authorLabel: '[CONFIRM STUDENT NAME & ATTEMPT WITH RASHMI]',
    course: 'CA Intermediate',
    format: 'Video',
    quote:
      '[CONFIRM 45–60 SECOND VIDEO CLIP & TRANSCRIPT WITH RASHMI — describing Advanced Accounting AS mastery and doubt-solving experience.]',
    confirmed: false,
  },
  {
    id: 'test-class11-text',
    authorLabel: '[CONFIRM STUDENT NAME WITH RASHMI]',
    course: 'Class 11 CBSE',
    format: 'Text',
    quote:
      '[CONFIRM APPROVED QUOTE WITH RASHMI — describing the transition into Class 11 Accountancy, Economics & Business Studies.]',
    confirmed: false,
  },
];

export const freeGuides = [
  {
    id: 'ca-foundation-formula-sheet',
    title: 'CA Foundation Accounting Formula & Adjustment Handbook',
    audience: 'For Class 12 & CA Foundation aspirants',
    description:
      'Quick-reference summary of accounting equations, depreciation methods, BRS reconciliation triggers, inventory valuation, and partnership ratio formulas [VERIFY ON ICAI SITE].',
    fileHref: assetPath('/resources/ca-foundation-accounting-formula-sheet.html'),
  },
  {
    id: 'us-cpa-cpa-australia-roadmap',
    title: 'US CPA & CPA Australia Career Roadmap for Indian Commerce Graduates',
    audience: 'For B.Com graduates, CA Inter/Final candidates & working professionals',
    description:
      'Side-by-side overview of exam sections, credit evaluation concepts, and realistic study pacing—written by someone who cleared CA, US CPA, and CPA Australia.',
    fileHref: assetPath('/resources/us-cpa-cpa-australia-roadmap.html'),
  },
];

export const youtubeSlots = [
  {
    id: 'yt-1',
    title: 'How to Think About Partnership Adjustments Without Memorising Rules [CONFIRM VIDEO LINK]',
    courseTag: 'Class 12 CBSE & CA Foundation',
    duration: '[CONFIRM DURATION]',
    videoUrl: '',
  },
  {
    id: 'yt-2',
    title: 'CA Intermediate Advanced Accounting: Avoiding Common Consolidation Mistakes [CONFIRM VIDEO LINK]',
    courseTag: 'CA Intermediate',
    duration: '[CONFIRM DURATION]',
    videoUrl: '',
  },
  {
    id: 'yt-3',
    title: 'CA vs US CPA vs CPA Australia: Choosing Your Next Global Step [CONFIRM VIDEO LINK]',
    courseTag: 'Global Certifications',
    duration: '[CONFIRM DURATION]',
    videoUrl: '',
  },
];

export const articles: ArticleItem[] = [
  {
    slug: 'icai-new-scheme-ca-foundation-strategy',
    title: 'How to Approach the 4-Paper ICAI CA Foundation New Scheme Without Panic',
    category: 'CA Foundation',
    readTime: '5 min read',
    publishedLabel: 'Study Guide [VERIFY LATEST ICAI NOTIFICATIONS]',
    excerpt:
      'With four distinct papers—including Quantitative Aptitude—success comes down to balancing subjective working-note speed with objective accuracy.',
    seoTitle: 'CA Foundation 4-Paper Strategy Guide | CA Rashmi Kathpal',
    seoDescription:
      'Practical study plan for CA Foundation 4 papers including Accounting, Business Laws, Quantitative Aptitude, and Business Economics under the ICAI New Scheme.',
    sections: [
      {
        heading: 'Understand what each paper actually tests',
        paragraphs: [
          'Students often treat CA Foundation as four unrelated textbooks. In reality, Papers 1 and 2 test written clarity and structured reasoning under time pressure, while Paper 3 (Quantitative Aptitude) and Paper 4 (Business Economics) reward fast conceptual precision and negative-marking discipline.',
          'Before buying extra reference books, finish the ICAI study material illustrations cleanly. In my Jalandhar classes, almost every repeated mistake comes from skipping foundational working notes—not from missing obscure edge cases.',
        ],
      },
      {
        heading: 'A practical weekly rhythm that protects retention',
        paragraphs: [
          'Avoid studying one subject for three weeks straight and ignoring the rest. Instead, anchor daily Accounts practice alongside alternating Law and Quantitative Aptitude drills.',
        ],
        bullets: [
          'Solve 3 full written Accounting problems per week under a strict timer with complete narration and working notes.',
          'Maintain a single two-page error log for Bank Reconciliation, Depreciation, and Partnership adjustments.',
          'Practise Paper 3 Quantitative Aptitude MCQs in 20-question timed sprints to build mental calculation confidence.',
        ],
      },
    ],
    complianceNote:
      'Syllabus structure and exam regulations should always be confirmed on official ICAI announcements [VERIFY ON ICAI SITE].',
  },
  {
    slug: 'class-12-accountancy-cash-flow-partnership-marks',
    title: 'Class 12 Accountancy: Where Board Marks Slip in Partnership & Cash Flow—and How to Fix Them',
    category: 'Class 12 CBSE',
    readTime: '6 min read',
    publishedLabel: 'Board Exam Guide',
    excerpt:
      'Most Class 12 students know the formulas—yet lose 8 to 12 avoidable marks to rushed Schedule III headings, hidden adjustments, and messy working notes.',
    seoTitle: 'Class 12 Accountancy Partnership & Cash Flow Tips | CA Rashmi Kathpal',
    seoDescription:
      'Practical CBSE Class 12 Accountancy advice from CA Rashmi Kathpal on Partnership accounts, Share Capital forfeiture, and Cash Flow Statement accuracy.',
    sections: [
      {
        heading: 'Treat working notes as part of your main answer',
        paragraphs: [
          'In CBSE Class 12 Accountancy (Code 055), examiners award step marks for clear Sacrificing/Gaining Ratios, Pro-Rata Allotment tables, and Provision for Tax / Accumulated Depreciation accounts.',
          'When working notes are scribbled in a corner margin, even a student who understands the adjustment risks losing step credit.',
        ],
      },
      {
        heading: 'Three high-yield habits for the 80-mark theory paper',
        paragraphs: [
          'Whether you study offline in Krishna Nagar or online with us, build these three habits three months before February boards:',
        ],
        bullets: [
          'Always prepare the Asset Account and Accumulated Depreciation Account side-by-side before touching Operating vs Investing Cash Flows.',
          'Write exact Schedule III Major Heads and Sub-Heads word-for-word rather than paraphrasing them.',
          'Check Capital Reserve on Share Forfeiture reissue proportionately when only part of the forfeited shares are reissued.',
        ],
      },
    ],
  },
  {
    slug: 'ca-us-cpa-cpa-australia-global-career-map',
    title: 'CA, US CPA, or CPA Australia? An Honest Comparison From Someone Who Qualified in All Three',
    category: 'Global Finance',
    readTime: '6 min read',
    publishedLabel: 'Career Perspective',
    excerpt:
      'You do not need every letter behind your name—you need the credential that fits the work, geography, and timeline you actually want.',
    seoTitle: 'CA vs US CPA vs CPA Australia Career Guide | CA Rashmi Kathpal',
    seoDescription:
      'Straight-talking comparison of CA, US CPA, and CPA Australia for Indian commerce students and professionals by triple-qualified educator CA Rashmi Kathpal.',
    sections: [
      {
        heading: 'Look at your target employers before picking an exam',
        paragraphs: [
          'Every week, students and parents ask me whether adding US CPA or CPA Australia automatically doubles career options. My straight answer: credentials open doors only when matched to the accounting standards and practice ecosystem you want to work in.',
          'Indian CA remains unmatched for statutory audit, domestic tax, and Indian corporate leadership. US CPA carries strong value across Big 4 US-delivery centres, multinational controllership, and US GAAP reporting teams. CPA Australia builds deep fluency across IFRS/AASB and Asia-Pacific/Australian mobility pathways.',
        ],
      },
      {
        heading: 'Why 1-to-1 chapter mastery beats generic marathon videos',
        paragraphs: [
          'Working professionals preparing for US CPA or CPA Australia rarely struggle with the entire syllabus—they hit a wall on two or three dense chapters like Leases, Deferred Taxes, Consolidation, or Entity Tax.',
          'That insight is exactly why I am building a 1-to-1 chapter-expert platform where you can book one focused hour on a single chapter with someone who actually practises it.',
        ],
      },
    ],
    complianceNote:
      'Independent educational perspective only; always verify live credit evaluations and licensing requirements with AICPA, NASBA, respective US State Boards, or CPA Australia.',
  },
];
