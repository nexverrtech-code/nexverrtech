import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TabsProps {
  label: string;
  items: { id: string; label: ReactNode }[];
  value: string;
  onChange: (id: string) => void;
  /** Styles each tab; receives whether it is selected. */
  tabClassName: (selected: boolean) => string;
  className?: string;
  children: ReactNode;
  panelClassName?: string;
}

/** Accessible tabs: arrow keys move, one tab stop, panel labelled by its tab. */
export function Tabs({ label, items, value, onChange, tabClassName, className, children, panelClassName }: TabsProps) {
  const uid = useId();
  const list = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = items.findIndex((item) => item.id === value);
    const next = (index + step + items.length) % items.length;
    onChange(items[next].id);
    list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <>
      <div ref={list} role="tablist" aria-label={label} className={className} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${uid}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              className={cn('min-h-11', tabClassName(selected))}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${value}`} className={panelClassName}>
        {children}
      </div>
    </>
  );
}
