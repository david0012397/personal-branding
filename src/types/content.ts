export type CourseSlug =
  | 'ca-foundation'
  | 'ca-intermediate'
  | 'ca-final'
  | 'class-11-commerce'
  | 'class-12-commerce'
  | 'global-certifications';

export interface SyllabusUnit {
  code: string;
  title: string;
  details: string;
  weightage?: string;
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface CourseItem {
  slug: CourseSlug;
  title: string;
  shortTitle: string;
  category: 'CA' | 'CBSE Class 11–12' | 'Global Exams';
  audience: string;
  mode: string;
  batchStatus: string;
  batchDates: string;
  fees: string;
  duration: string;
  faculty: string;
  summary: string;
  outcomes: string[];
  syllabusTitle: string;
  syllabusVerificationNote?: string;
  syllabusUnits: SyllabusUnit[];
  faqs: CourseFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export interface ResultSlot {
  id: string;
  studentLabel: string;
  exam: string;
  year: string;
  attempt: string;
  highlight: string;
  consentNote: string;
  confirmed: boolean;
}

export interface TestimonialSlot {
  id: string;
  authorLabel: string;
  course: string;
  format: 'Text' | 'Video' | 'Google Review';
  quote: string;
  confirmed: boolean;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  complianceNote?: string;
}

export interface FAQItem {
  id: string;
  category: 'CA & CPA Advisory' | 'CA & Commerce' | 'Batches & Fees' | 'Global Platform';
  question: string;
  answer: string;
}

export interface RecognitionItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  experience: string;
  specialization: string;
  photoPath: string;
  photoAlt: string;
  software?: string[];
  confirmNote?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  photoPath: string;
  photoAlt: string;
  programNote: string;
}
