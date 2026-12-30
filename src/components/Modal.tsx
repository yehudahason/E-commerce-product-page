import { useLayoutEffect, useRef, type ReactNode, type KeyboardEvent } from 'react';

/** A native modal makes everything outside it inert and traps sequential focus. */
export function Modal({ label, className, describedBy, onDismiss, onKeyDown, children }: {
  label: string;
  className: string;
  describedBy?: string;
  onDismiss: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => {
      if (dialog.open) dialog.close();
      // The browser also restores focus; this covers conditional unmounting.
      if (opener?.isConnected && opener.getClientRects().length) opener.focus();
    };
  }, []);

  return (
    <dialog ref={ref} aria-modal="true" aria-label={label} aria-describedby={describedBy} className={className}
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onDismiss(); }}
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          const focusables = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
          )).filter((element) => element.getClientRects().length > 0);
          const first = focusables[0];
          const last = focusables.at(-1);
          if (event.shiftKey && document.activeElement === first && last) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last && first) {
            event.preventDefault();
            first.focus();
          }
        }
        onKeyDown?.(event);
      }}>
      {children}
    </dialog>
  );
}
