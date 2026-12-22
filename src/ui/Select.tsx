import { ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> {
  label?: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

/** Soft "filter pill" select. A transparent native <select> sits on top, so keyboard and screen readers work natively. */
export function Select<T extends string = string>({ label, value, options, onChange, id, ...aria }: SelectProps<T>) {
  const current = options.find((o) => o.value === value);
  return (
    <span className="pb-select">
      {label && <span className="pb-select__label" aria-hidden>{label}:</span>}
      <span className="pb-select__value" aria-hidden>{current?.label}</span>
      <ChevronDown size={14} className="pb-select__chev" aria-hidden />
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        aria-label={id ? undefined : aria['aria-label'] ?? label}
        aria-describedby={aria['aria-describedby']}
        aria-invalid={aria['aria-invalid']}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </span>
  );
}
