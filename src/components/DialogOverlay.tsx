import { useEffect, useRef } from 'react';
import type { ReactNode, HTMLAttributes } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

interface DialogOverlayProps extends HTMLAttributes<HTMLDivElement> {
  labelledBy?: string;
  label?: string;
  onClose: () => void;
  onArrow?: (dir: -1 | 1) => void;
  children: ReactNode;
}

export function DialogOverlay({ labelledBy, label, onClose, onArrow, children, ...rest }: DialogOverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);
  const callbacks = useRef({ onClose, onArrow });
  callbacks.current = { onClose, onArrow };

  useEffect(() => {
    restoreTo.current = document.activeElement as HTMLElement | null;
    const node = ref.current;
    node?.querySelectorAll<HTMLElement>(FOCUSABLE)[0]?.focus();

    function onKeyDown(e: globalThis.KeyboardEvent) {
      const { onClose: close, onArrow: arrow } = callbacks.current;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (arrow && e.key === 'ArrowLeft') arrow(-1);
      if (arrow && e.key === 'ArrowRight') arrow(1);
      if (e.key === 'Tab' && node) {
        const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      restoreTo.current?.focus();
    };
  }, []);

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={labelledBy} aria-label={label} {...rest}>
      {children}
    </div>
  );
}
