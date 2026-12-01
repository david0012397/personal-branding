'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CourseEnquiryForm } from './CourseEnquiryForm';
import { trackEvent } from '@/lib/analytics';

interface BookingContextValue {
  openDemoModal: (defaultCourse?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openDemoModal: () => {},
});

export function useBookingModal() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string>('CA Foundation');

  const openDemoModal = useCallback((defaultCourse?: string) => {
    if (defaultCourse) setSelectedCourse(defaultCourse);
    trackEvent('book_demo_click', { course: defaultCourse || 'General' });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeDemoModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  // Fallback light-dismiss when native closedby="any" is unsupported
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
    <BookingContext.Provider value={{ openDemoModal }}>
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
            <h2 id="demo-dialog-title">Book a free demo class</h2>
            <p className="field-hint" style={{ marginTop: '0.25rem' }}>
              Try a live session in Krishna Nagar, Jalandhar or online before you decide.
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close booking dialog"
            onClick={closeDemoModal}
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">
          <CourseEnquiryForm
            formId="modal-demo-form"
            initialCourse={selectedCourse}
            submitLabel="Request free demo slot"
            source="demo_modal"
            onSubmitted={closeDemoModal}
          />
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
