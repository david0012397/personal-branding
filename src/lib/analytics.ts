declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | 'book_demo_click'
  | 'consultation_click'
  | 'whatsapp_click'
  | 'call_click'
  | 'course_card_click'
  | 'lead_magnet_submit'
  | 'lead_magnet_download'
  | 'enquiry_form_submit'
  | 'business_enquiry_submit'
  | 'waitlist_submit'
  | 'teacher_apply_submit'
  | 'platform_cta_click';

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...(params || {}) });
    }
  } catch {
    // Non-blocking analytics failure
  }
}
