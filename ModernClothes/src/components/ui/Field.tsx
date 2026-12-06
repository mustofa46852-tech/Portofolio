import type { ReactNode } from "react";

export const inputCls =
  "min-h-12 w-full rounded-lg border border-line bg-bg px-4 text-base placeholder:text-muted/70 focus-visible:border-accent aria-[invalid=true]:border-danger";

interface Props {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ id, label, required, error, hint, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label} {required ? <span aria-hidden="true">*</span> : <span className="font-normal text-muted">(opsional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
