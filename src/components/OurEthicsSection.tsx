'use client';

import React, { useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  Lock,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { ethicsMetrics, ethicsPromises, ethicsSlides, workingSteps, type EthicsPromise } from '@/data/ethics';
import { assetPath } from '@/data/siteConfig';

function PromiseIcon({ icon }: { icon: EthicsPromise['icon'] }) {
  switch (icon) {
    case 'lock':
      return <Lock size={18} aria-hidden="true" />;
    case 'scale':
      return <Scale size={18} aria-hidden="true" />;
    case 'eye':
      return <Eye size={18} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 size={18} aria-hidden="true" />;
    case 'clock':
      return <Clock size={18} aria-hidden="true" />;
    case 'book':
      return <BookOpenCheck size={18} aria-hidden="true" />;
  }
}

export function OurEthicsSection({ surface = 'paper' }: { surface?: 'paper' | 'surface' | 'tint' }) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = ethicsSlides[activeSlideIndex];

  const sectionClass =
    surface === 'surface'
      ? 'section section-surface'
      : surface === 'tint'
      ? 'section section-tint'
      : 'section section-paper';

  const prevSlide = () => {
    setActiveSlideIndex((idx) => (idx === 0 ? ethicsSlides.length - 1 : idx - 1));
  };

  const nextSlide = () => {
    setActiveSlideIndex((idx) => (idx === ethicsSlides.length - 1 ? 0 : idx + 1));
  };

  return (
    <section className={sectionClass} id="our-ethics">
      <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>Our Ethics &amp; Working Standards</span>
            </span>
            <h2>Six people, one standard: how Rashmi’s team works</h2>
            <p className="section-lead">
              The standards, the people, and the four-step working habits behind every set of books we handle. Our lead members direct dedicated subordinates and operate on their own laptops, infrastructure, and technologies.
            </p>
          </div>

          <a
            href={assetPath('/docs/our-ethics.pptx')}
            download="CA-Rashmi-Kathpal-Our-Ethics.pptx"
            className="btn btn-primary"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Our Ethics PPTX</span>
          </a>
        </div>

        {/* Metrics Strip */}
        <div className="grid-4">
          {ethicsMetrics.map((m) => (
            <div key={m.label} className="card card-tint" style={{ padding: 'var(--space-4)', gap: '0.35rem' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-navy)', lineHeight: 1.1 }}>
                {m.value}
              </strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{m.label}</span>
            </div>
          ))}
        </div>

        {/* How We Work: 4 Steps */}
        <div style={{ display: 'grid', gap: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.375rem', marginBottom: '0.25rem' }}>How we work: four steps</h3>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', margin: 0 }}>
              Questions are raised early, and mistakes are owned and fixed.
            </p>
          </div>

          <div className="grid-4">
            {workingSteps.map((ws) => (
              <article key={ws.step} className="card" style={{ gap: '0.6rem' }}>
                <span className="badge badge-blue">Step {ws.step}</span>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--color-navy)', margin: 0 }}>{ws.title}</h4>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', margin: 0 }}>{ws.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Six Promises We Keep */}
        <div style={{ display: 'grid', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.375rem', margin: 0 }}>Six promises we keep</h3>
          <div className="grid-3">
            {ethicsPromises.map((promise) => (
              <article key={promise.id} className="card" style={{ gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-brand-blue)' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-surface-tint)',
                      color: 'var(--color-navy)',
                    }}
                  >
                    <PromiseIcon icon={promise.icon} />
                  </span>
                  <h4 style={{ fontSize: '1.0625rem', color: 'var(--color-navy)', margin: 0 }}>{promise.title}</h4>
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)', margin: 0 }}>{promise.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Presentation Deck Viewer */}
        <div
          className="card"
          style={{
            backgroundColor: 'var(--color-navy)',
            color: '#f8fafc',
            borderColor: 'rgba(212, 168, 83, 0.35)',
            padding: 'clamp(1.25rem, 3vw, 2.25rem)',
            gap: '1.25rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
              paddingBottom: '0.85rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 700, color: '#f5b841' }}>
              <FileSpreadsheet size={16} aria-hidden="true" />
              <span>Presentation Deck · Slide {currentSlide.number} of {ethicsSlides.length}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous ethics slide"
                className="btn btn-outline"
                style={{
                  minHeight: '36px',
                  padding: '0.35rem 0.75rem',
                  color: '#ffffff',
                  borderColor: 'rgba(255,255,255,0.28)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next ethics slide"
                className="btn btn-outline"
                style={{
                  minHeight: '36px',
                  padding: '0.35rem 0.75rem',
                  color: '#ffffff',
                  borderColor: 'rgba(255,255,255,0.28)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#93c5fd' }}>
              {currentSlide.kicker}
            </span>
            <h3 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', color: '#ffffff', margin: 0 }}>
              {currentSlide.title}
            </h3>
            <p style={{ fontSize: '1rem', color: '#e2e8f0', margin: 0, maxWidth: '68ch' }}>
              {currentSlide.lead}
            </p>
            <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem', display: 'grid', gap: '0.45rem', color: '#cbd5e1', fontSize: '0.9375rem' }}>
              {currentSlide.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }} role="tablist" aria-label="Select presentation slide">
              {ethicsSlides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlideIndex(idx)}
                    style={{
                      minWidth: '32px',
                      height: '32px',
                      padding: '0 0.5rem',
                      borderRadius: '8px',
                      border: isActive ? '1.5px solid #f5b841' : '1px solid rgba(255,255,255,0.22)',
                      backgroundColor: isActive ? '#f5b841' : 'rgba(255,255,255,0.06)',
                      color: isActive ? '#0b2545' : '#e2e8f0',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {slide.number}
                  </button>
                );
              })}
            </div>

            <a
              href={assetPath('/docs/our-ethics.pptx')}
              download="CA-Rashmi-Kathpal-Our-Ethics.pptx"
              style={{ color: '#f5b841', fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download full 8-slide PowerPoint (.pptx)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
