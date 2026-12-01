'use client';

import * as React from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'iframe',
  'object',
  'embed',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Returns keyboard-focusable elements inside a container following HTML spec rules:
 * - Excludes disabled controls and controls inside any disabled <fieldset> ancestor
 *   (respecting the HTML first direct-child <legend> exception for every ancestor).
 * - Excludes elements hidden via `hidden`, `aria-hidden="true"`, `[inert]`,
 *   `display: none`, `visibility: hidden`, or `checkVisibility()`.
 */
export function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));

  return candidates.filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
      return false;
    }
    if (el.tabIndex < 0 || el.hasAttribute('hidden')) {
      return false;
    }

    // HTML disabled <fieldset> ancestor check with first direct-child <legend> exception
    let ancestor: HTMLElement | null = el.parentElement;
    while (ancestor && container.contains(ancestor)) {
      if (
        ancestor.tagName === 'FIELDSET' &&
        ((ancestor as HTMLFieldSetElement).disabled || ancestor.hasAttribute('disabled'))
      ) {
        const firstLegend = Array.from(ancestor.children).find(
          (child) => child.tagName === 'LEGEND',
        );
        if (!firstLegend || !firstLegend.contains(el)) {
          return false;
        }
      }
      ancestor = ancestor.parentElement;
    }

    if (el.closest('[aria-hidden="true"]') || el.closest('[inert]')) {
      return false;
    }

    if (typeof window !== 'undefined') {
      const withCheckVisibility = el as HTMLElement & {
        checkVisibility?: (options?: {
          checkOpacity?: boolean;
          checkVisibilityCSS?: boolean;
        }) => boolean;
      };
      if (typeof withCheckVisibility.checkVisibility === 'function') {
        if (!withCheckVisibility.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true })) {
          return false;
        }
      }

      if (typeof window.getComputedStyle === 'function') {
        try {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') {
            return false;
          }
        } catch {
          // Graceful fallback in synthetic DOM environments
        }
      }
    }

    return true;
  });
}

export interface UseFocusTrapOptions {
  isOpen: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onClose?: () => void;
  closeOnEscape?: boolean;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  lockBodyScroll?: boolean;
}

/**
 * Reusable accessible dialog/drawer focus trap:
 * - Captures trigger element before open and restores focus on unmount/close.
 * - Traps Tab / Shift+Tab inside container and recaptures escaped focus.
 * - Handles Escape dismissal and body scroll lock.
 */
export function useFocusTrap({
  isOpen,
  containerRef,
  onClose,
  closeOnEscape = true,
  initialFocusRef,
  lockBodyScroll = true,
}: UseFocusTrapOptions): void {
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const wasOpenRef = React.useRef(false);

  // Capture triggering element synchronously when transitioning closed -> open
  if (isOpen && !wasOpenRef.current && typeof document !== 'undefined') {
    if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
  }

  React.useEffect(() => {
    wasOpenRef.current = isOpen;

    if (isOpen) {
      const prevOverflow = typeof document !== 'undefined' ? document.body.style.overflow : '';
      if (lockBodyScroll && typeof document !== 'undefined') {
        document.body.style.overflow = 'hidden';
      }

      const rafId = window.requestAnimationFrame(() => {
        if (initialFocusRef?.current) {
          initialFocusRef.current.focus();
          return;
        }
        const focusable = getFocusableElements(containerRef.current);
        if (focusable.length > 0) {
          const firstInput = focusable.find(
            (el) => el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT',
          );
          (firstInput ?? focusable[0]).focus();
        } else {
          containerRef.current?.focus();
        }
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && closeOnEscape && onClose) {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === 'Tab') {
          const focusable = getFocusableElements(containerRef.current);
          if (focusable.length === 0) {
            e.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement;

          if (e.shiftKey) {
            if (active === first || !containerRef.current?.contains(active)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (active === last || !containerRef.current?.contains(active)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      const handleFocusIn = (e: FocusEvent) => {
        const container = containerRef.current;
        if (container && !container.contains(e.target as Node)) {
          const focusable = getFocusableElements(container);
          if (focusable.length > 0) {
            focusable[0].focus();
          } else {
            container.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      document.addEventListener('focusin', handleFocusIn);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('focusin', handleFocusIn);
        if (lockBodyScroll && typeof document !== 'undefined') {
          document.body.style.overflow = prevOverflow;
        }
      };
    }

    // Restore focus to original triggering element after close
    if (triggerRef.current) {
      const target = triggerRef.current;
      triggerRef.current = null;
      const rafId = window.requestAnimationFrame(() => {
        if (typeof document !== 'undefined' && document.body.contains(target)) {
          target.focus();
        }
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    return undefined;
  }, [isOpen, containerRef, onClose, closeOnEscape, initialFocusRef, lockBodyScroll]);
}
