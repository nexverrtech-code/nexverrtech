import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const control =
  'w-full rounded-[0.25rem_0.75rem_0.25rem_0.75rem] border border-[#8a90a6] bg-white px-4 text-[1.0625rem] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-ink-faint hover:border-violet focus:border-violet focus:outline-none focus:ring-4 focus:ring-violet/15 aria-[invalid=true]:border-[#b3261e] aria-[invalid=true]:ring-[#b3261e]/15';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export function FieldWrapper({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="font-medium text-ink">
        {label}
        {required ? null : <span className="ml-1.5 text-[0.9375rem] font-normal text-ink-faint">optional</span>}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="-mt-1 text-[0.9375rem] text-ink-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-[0.9375rem] font-medium text-[#a01f18]">
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function TextInput({ className, ...rest }, ref) {
    return <input ref={ref} className={cn(control, 'h-12 sm:h-[3.25rem]', className)} {...rest} />;
  },
);

export const SelectInput = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function SelectInput({ className, children, ...rest }, ref) {
    return (
      <div className="relative">
        <select ref={ref} className={cn(control, 'h-12 sm:h-[3.25rem] appearance-none pr-11', className)} {...rest}>
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    );
  },
);

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function TextArea({ className, ...rest }, ref) {
    return <textarea ref={ref} className={cn(control, 'min-h-[6.5rem] sm:min-h-[8.5rem] resize-y py-3 leading-relaxed', className)} {...rest} />;
  },
);
