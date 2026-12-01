import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courses, getCourseBySlug } from '@/data/courses';
import { CoursePageTemplate } from '@/components/CoursePageTemplate';

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};

  return {
    title: course.seoTitle,
    description: course.seoDescription,
    alternates: { canonical: `/courses/${course.slug}/` },
    openGraph: {
      title: course.seoTitle,
      description: course.seoDescription,
      url: `/courses/${course.slug}/`,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return <CoursePageTemplate course={course} />;
}
