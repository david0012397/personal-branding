import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, PlayCircle } from 'lucide-react';
import { articles, youtubeSlots } from '@/data/socialProof';
import { LeadMagnetSection } from '@/components/LeadMagnetSection';

export const metadata: Metadata = {
  title: 'Learn — Free Commerce Guides, CA Blog & YouTube Lessons | CA Rashmi Kathpal',
  description:
    'Free downloadable CA Foundation Accounting formula sheets, US CPA / CPA Australia roadmap, study strategy articles, and video concept lessons by CA Rashmi Kathpal.',
  alternates: { canonical: '/learn/' },
  openGraph: {
    title: 'Learn Accounting & Finance — Free Guides & Blog',
    description:
      'Study guides, printable formula sheets, and concept lessons for CA Foundation, CA Inter, Class 11–12 & US CPA aspirants.',
    url: '/learn/',
  },
};

export default function LearnPage() {
  return (
    <>
      <section className="section-tight section-paper">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">
              <BookOpen size={17} aria-hidden="true" />
              <span>Free Learning Library</span>
            </span>
            <h1>Guides, revision sheets &amp; honest exam strategy</h1>
            <p className="section-lead">
              Practical resources written in clear English for CA aspirants, CBSE Class 11–12 students, parents, and Indian finance graduates exploring US CPA or CPA Australia.
            </p>
          </div>

          <LeadMagnetSection />
        </div>
      </section>

      <section className="section section-surface" id="blog-articles">
        <div className="container">
          <div className="section-header">
            <h2>Articles &amp; Exam Guides</h2>
          </div>

          <div className="grid-3">
            {articles.map((post) => (
              <article key={post.slug} className="card card-interactive">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.8125rem' }}>
                  <span className="badge badge-blue">{post.category}</span>
                  <span style={{ color: 'var(--color-ink-muted)', fontWeight: 600 }}>{post.readTime}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>{post.title}</h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>{post.excerpt}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link href={`/learn/${post.slug}/`} className="btn btn-outline" style={{ width: '100%' }}>
                    <span>Read full guide</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="youtube-lessons">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">
              <PlayCircle size={17} aria-hidden="true" />
              <span>Video Lessons</span>
            </span>
            <h2>YouTube Concept Walkthroughs</h2>
            <p className="section-lead">
              Slots prepared for CA Rashmi Kathpal’s YouTube channel embed links <span className="confirm-tag">[CONFIRM YOUTUBE CHANNEL URL &amp; VIDEO IDS WITH RASHMI]</span>.
            </p>
          </div>

          <div className="grid-3">
            {youtubeSlots.map((vid) => (
              <article key={vid.id} className="card">
                <span className="badge badge-gold">{vid.courseTag}</span>
                <h3 style={{ fontSize: '1.125rem' }}>{vid.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
                  Duration: {vid.duration} — Embed lazy-loaded YouTube player once official video URL is supplied.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
