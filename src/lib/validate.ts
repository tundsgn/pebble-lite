export type Rules<T> = Partial<Record<keyof T, (value: string, all: T) => string | undefined>>;
export type Errors<T> = Partial<Record<keyof T, string>>;

export const required = (msg = 'This field is required') => (v: string) => (v.trim() ? undefined : msg);
export const email = (v: string) => (!v.trim() ? 'Email is required' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : 'Enter a valid email, like name@shop.com');
export const minLength = (n: number, label = 'This field') => (v: string) => (v.length >= n ? undefined : `${label} must be at least ${n} characters`);

export function validate<T extends object>(values: T, rules: Rules<T>): Errors<T> {
  const out: Errors<T> = {};
  for (const key in rules) {
    const msg = rules[key]?.(String((values as Record<string, unknown>)[key as string] ?? ""), values);
    if (msg) out[key] = msg;
  }
  return out;
}

/** After a failed submit, move focus to the first invalid control (WCAG 3.3.1). */
export function focusFirstInvalid(form: HTMLFormElement | null) {
  setTimeout(() => form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
