'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, CalendarCheck, Menu, MessageCircle, X } from 'lucide-react';
import { assetPath, siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';
import { useBookingModal } from './BookingProvider';
import { trackEvent } from '@/lib/analytics';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About & Credentials' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#team', label: 'Team' },
  { href: '/courses/', label: 'Academy' },
  { href: '/platform/', label: '1-to-1 Platform' },
  { href: '/contact/', label: 'Contact' },
];

export function BrandHeader() {
  const pathname = usePathname() || '/';
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const { openBusinessModal } = useBookingModal();

  const openDrawer = () => {
    const drawer = drawerRef.current;
    if (drawer && !drawer.open) {
      drawer.showModal();
    }
  };

  const closeDrawer = () => {
    const drawer = drawerRef.current;
    if (drawer && drawer.open) {
      drawer.close();
    }
  };

  // Close drawer automatically on navigation
  useEffect(() => {
    closeDrawer();
  }, [pathname]);

  // Fallback light-dismiss for drawer when closedby="any" is unsupported
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = drawer.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) drawer.close();
    };

    drawer.addEventListener('pointerdown', onPointerDown);
    drawer.addEventListener('pointerup', onPointerUp);
    return () => {
      drawer.removeEventListener('pointerdown', onPointerDown);
      drawer.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Batch announcement">
        <div className="container announcement-inner">
          <div className="announcement-meta">
            <span className="announcement-date">{siteConfig.announcement.dateLabel}</span>
            <span>{siteConfig.announcement.text}</span>
          </div>
          <Link href={siteConfig.announcement.ctaHref} className="announcement-link">
            <span>{siteConfig.announcement.ctaLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-link" aria-label="CA Rashmi Kathpal home">
            <img
              src={assetPath('/images/ca-rashmi-logo.webp')}
              alt=""
              width={68}
              height={29}
              aria-hidden="true"
              style={{ flexShrink: 0, objectFit: 'contain' }}
            />
            <span className="brand-wordmark">
              <span className="brand-name">{siteConfig.brandName}</span>
              <span className="brand-sub">CA, US CPA &amp; CPA Australia</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary header-demo-btn"
              onClick={() => openBusinessModal()}
            >
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Book Consultation</span>
            </button>

            <button
              type="button"
              className="menu-toggle-btn"
              aria-label="Open navigation menu"
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
            >
              <Menu size={18} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="nav-drawer"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="nav-drawer-head">
          <span className="brand-name">{siteConfig.brandName}</span>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="nav-drawer-body" aria-label="Mobile Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-drawer-link"
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={closeDrawer}
            >
              <span>{item.label}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ))}

          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeDrawer();
                openBusinessModal();
              }}
            >
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Book Consultation</span>
            </button>

            <a
              href={buildWhatsAppUrl("Hello CA Rashmi Kathpal, I'd like to discuss CA / CPA advisory or accounting services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              onClick={() => trackEvent('whatsapp_click', { location: 'mobile_drawer' })}
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
