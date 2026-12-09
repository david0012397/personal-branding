import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { articles } from '@/data/socialProof';
import { siteConfig } from '@/data/siteConfig';
import { JsonLd, getBreadcrumbSchema } from '@/components/JsonLd';

export function generateStaticParams() {
  return articles.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = articles.find((a) => a.slug === slug);
  if (!post) return {};

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: `/learn/${post.slug}/` },
    openGraph: {
      type: 'article',
      title: post.seoTitle,
      description: post.seoDescription,
      url: `/learn/${post.slug}/`,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = articles.find((a) => a.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription,
    author: {
      '@type': 'Person',
      name: 'CA Rashmi Kathpal',
      url: `${siteConfig.siteUrl}/about/`,
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: siteConfig.instituteName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/learn/${post.slug}/`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', 'p'],
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `${siteConfig.siteUrl}/` },
    { name: 'Learn', url: `${siteConfig.siteUrl}/learn/` },
    { name: post.title, url: `${siteConfig.siteUrl}/learn/${post.slug}/` },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <article className="section section-paper">
        <div className="container-narrow" style={{ display: 'grid', gap: '1.75rem' }}>
          <div>
            <Link href="/learn/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Learn Hub</span>
            </Link>
          </div>

          <header style={{ display: 'grid', gap: '0.875rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', alignItems: 'center', fontSize: '0.875rem' }}>
              <span className="badge badge-blue">{post.category}</span>
              <span style={{ color: 'var(--color-ink-muted)', fontWeight: 600 }}>{post.readTime}</span>
              <span style={{ color: 'var(--color-gold-deep)', fontWeight: 600 }}>{post.publishedLabel}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="section-lead">{post.excerpt}</p>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
              Written by <strong>CA Rashmi Kathpal</strong> (CA, US CPA, CPA Australia)
            </div>
          </header>

          <div style={{ display: 'grid', gap: '2rem' }}>
            {post.sections.map((sec) => (
              <section key={sec.heading} style={{ display: 'grid', gap: '0.875rem' }}>
                <h2 style={{ fontSize: '1.625rem' }}>{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} style={{ color: 'var(--color-ink)', lineHeight: 1.72 }}>
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul style={{ display: 'grid', gap: '0.625rem', paddingInlineStart: '1.25rem', listStyle: 'disc', color: 'var(--color-ink-muted)' }}>
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {post.complianceNote && (
            <div className="card card-tint">
              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{post.complianceNote}</p>
            </div>
          )}

          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div style={{ maxWidth: '30rem', display: 'grid', gap: '0.25rem' }}>
              <strong style={{ color: 'var(--color-navy)', fontSize: '1.125rem' }}>Need help applying this in your syllabus?</strong>
              <span style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>
                Book a free demo lecture offline in Jalandhar or live online.
              </span>
            </div>
            <Link href="/contact/" className="btn btn-primary">
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Book a free demo</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
