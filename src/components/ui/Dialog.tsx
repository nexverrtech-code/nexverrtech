import { useEffect, useRef, type ReactNode } from 'react';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { cn } from '@/lib/utils';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  id?: string;
  label?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Native modal `<dialog>`: the browser traps focus, makes the page behind it
 * inert, closes on Escape and returns focus. Entry and exit are CSS.
 */
export function Dialog({ open, onClose, id, label, labelledBy, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={cn('nx-dialog', className)}
    >
      {children}
    </dialog>
  );
}
