import { cloneElement, forwardRef, isValidElement, useId, type InputHTMLAttributes, type ReactElement, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';
import { cx } from '@/lib/cx';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  trailing?: ReactNode;
  pill?: boolean;
  wrapClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { icon, trailing, pill, wrapClassName, ...rest },
  ref,
) {
  return (
    <div className={cx('pb-input', pill && 'pb-input--pill', wrapClassName)} data-invalid={rest['aria-invalid'] ? 'true' : undefined}>
      {icon && <span aria-hidden style={{ display: 'contents' }}>{icon}</span>}
      <input ref={ref} {...rest} />
      {trailing}
    </div>
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  return <textarea ref={ref} className={cx('pb-textarea', className)} {...rest} />;
});

export interface FieldProps {
  label: string;
  /** The control. Receives id, aria-describedby and aria-invalid automatically. */
  children: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  /** Hide the label visually (still read by screen readers). */
  hideLabel?: boolean;
}

/** Labelled form field. Wires label, hint and error to the control for assistive tech. */
export function Field({ label, children, hint, error, required, hideLabel }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required || undefined,
      })
    : children;
  return (
    <div className="pb-field">
      <label htmlFor={id} className={cx('pb-field__label', hideLabel && 'pb-sr-only')}>
        {label}
        {required && <span className="pb-req" aria-hidden>*</span>}
      </label>
      {control}
      {hint && !error && <span id={hintId} className="pb-field__hint">{hint}</span>}
      {error && (
        <span id={errId} className="pb-field__error">
          <AlertCircle size={12} aria-hidden /> {error}
        </span>
      )}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="pb-kbd">{children}</kbd>;
}

export function Checkbox({ label, checked, onChange, id }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void; id?: string }) {
  return (
    <label className="pb-check">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}
