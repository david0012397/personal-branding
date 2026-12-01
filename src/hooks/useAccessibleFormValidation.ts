'use client';

import { useEffect, useRef } from 'react';

/**
 * Synchronizes visual :user-invalid / fallback state with aria-invalid,
 * data-error aria-describedby references, and a single polite live region
 * as specified in Modern Web Guidance (validate-input-after-interaction &
 * accessible-error-announcement).
 */
export function useAccessibleFormValidation(formRef: React.RefObject<HTMLFormElement | null>) {
  const dirtyRef = useRef<WeakMap<Element, { interacted: boolean; blurred: boolean }>>(new WeakMap());

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('selector(:user-invalid)');

    // Create or reuse single polite live region for the page
    let announcer = document.getElementById('form-error-announcer');
    if (!announcer) {
      announcer = document.createElement('div');
      announcer.id = 'form-error-announcer';
      announcer.setAttribute('aria-live', 'polite');
      announcer.className = 'visually-hidden';
      document.body.appendChild(announcer);
    }

    let announceTimer: number | undefined;
    let announcedField: Element | null = null;
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length > 0) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelEl = form.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(el.id)}"]`);
      const labelPrefix = labelEl ? `${labelEl.textContent?.trim()}: ` : '';
      window.clearTimeout(announceTimer);
      announcer!.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer!.textContent = `${labelPrefix}${errorNode.textContent?.replace(/\s+/g, ' ').trim() || ''}`;
      }, 500);
    };

    const isFieldInvalid = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      return el.classList.contains('user-invalid-fallback');
    };

    const syncAria = (el: EventTarget | null, shouldAnnounce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) {
        return;
      }
      const invalid = isFieldInvalid(el);
      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          window.clearTimeout(announceTimer);
          announcer!.textContent = '';
        }
      }
    };

    const updateFallbackClasses = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      if (supportsUserInvalid) return;
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    // Initialize all form controls at aria-invalid="false"
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach(
      (el) => {
        if (!el.hasAttribute('aria-invalid')) {
          el.setAttribute('aria-invalid', 'false');
        }
      }
    );

    const onBlur = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        const state = dirtyRef.current.get(target) || { interacted: false, blurred: false };
        state.blurred = true;
        dirtyRef.current.set(target, state);
        if (state.interacted) updateFallbackClasses(target);
      }
      syncAria(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        const state = dirtyRef.current.get(target) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyRef.current.set(target, state);
        if (state.blurred) updateFallbackClasses(target);
      }
      if (target.hasAttribute('aria-invalid')) {
        syncAria(target, false);
      }
    };

    const onChange = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        const state = dirtyRef.current.get(target) || { interacted: false, blurred: false };
        state.interacted = true;
        state.blurred = true;
        dirtyRef.current.set(target, state);
        updateFallbackClasses(target);
      }
      syncAria(target, true);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        dirtyRef.current.set(target, { interacted: true, blurred: true });
        updateFallbackClasses(target);
      }
      announced.add(target);
      syncAria(target, false);
    };

    const onReset = () => {
      window.setTimeout(() => {
        form
          .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')
          .forEach((el) => {
            dirtyRef.current.delete(el);
            el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            syncAria(el, false);
          });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, [formRef]);
}
