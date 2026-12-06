import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenText } from 'lucide-react';
import { articles } from '@/data/socialProof';

export function BlogsSection({ surface = 'paper' }: { surface?: 'paper' | 'surface' | 'tint' }) {
  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  // Feature the 3 engaging blog posts (Facts & Myths, Bookkeeping Story, Banking & Finance Facts)
  const featuredBlogs = articles.slice(3, 6);

  return (
    <section className={sectionClass} id="blogs">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">
              <BookOpenText size={17} aria-hidden="true" />
              <span>Blogs &amp; Financial Insights</span>
            </span>
            <h2>Facts, myths, bookkeeping stories &amp; banking insights</h2>
            <p className="section-lead">
              Short, readable stories on how accounting, banks, and audits really work—written for business owners, founders, and finance learners.
            </p>
          </div>

          <Link href="/learn/#blog-articles" className="btn btn-outline">
            <span>View all articles</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-3">
          {featuredBlogs.map((post) => (
            <article key={post.slug} className="card card-interactive">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem' }}>
                <span className="badge badge-blue">{post.category}</span>
                <span style={{ color: 'var(--color-ink-muted)', fontWeight: 600 }}>{post.readTime}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', lineHeight: 1.3 }}>{post.title}</h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>{post.excerpt}</p>
              <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Link href={`/learn/${post.slug}/`} className="btn btn-outline" style={{ width: '100%' }}>
                  <span>Read article</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
