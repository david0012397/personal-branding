'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CourseEnquiryForm } from './CourseEnquiryForm';
import { BusinessEnquiryForm } from './BusinessEnquiryForm';
import { trackEvent } from '@/lib/analytics';

interface BookingContextValue {
  openDemoModal: (defaultCourse?: string) => void;
  openBusinessModal: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  openDemoModal: () => {},
  openBusinessModal: () => {},
});

export function useBookingModal() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [mode, setMode] = useState<'business' | 'demo'>('business');
  const [selectedCourse, setSelectedCourse] = useState<string>('CA Foundation');

  const openDemoModal = useCallback((defaultCourse?: string) => {
    setMode('demo');
    if (defaultCourse) setSelectedCourse(defaultCourse);
    trackEvent('book_demo_click', { course: defaultCourse || 'General' });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const openBusinessModal = useCallback(() => {
    setMode('business');
    trackEvent('consultation_click', { location: 'modal' });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <BookingContext.Provider value={{ openDemoModal, openBusinessModal }}>
      {children}
      <dialog
        ref={dialogRef}
        id="demo-booking-dialog"
        className="modal-dialog"
        aria-labelledby="demo-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="modal-header">
          <div>
            <h2 id="demo-dialog-title">
              {mode === 'business' ? 'Request a Business Consultation' : 'Book a free demo class'}
            </h2>
            <p className="field-hint" style={{ marginTop: '0.25rem' }}>
              {mode === 'business'
                ? 'For domestic & international firms seeking CA, US CPA, CPA Australia, or bookkeeping support.'
                : 'Try a live session in Krishna Nagar, Jalandhar or online before you decide.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close dialog"
            onClick={closeModal}
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">
          {mode === 'business' ? (
            <BusinessEnquiryForm formId="modal-business-form" source="business_modal" onSubmitted={closeModal} />
          ) : (
            <CourseEnquiryForm
              formId="modal-demo-form"
              initialCourse={selectedCourse}
              submitLabel="Request free demo slot"
              source="demo_modal"
              onSubmitted={closeModal}
            />
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
