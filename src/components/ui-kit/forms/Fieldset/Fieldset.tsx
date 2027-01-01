import type { FieldsetHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface FieldsetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: ReactNode;
}

/** Groups related fields (e.g. a `RadioGroup` plus its description) under one `<legend>`. */
export function Fieldset({ legend, className, children, ...props }: FieldsetProps) {
  return (
    <fieldset className={cn("rounded-2xl border border-[var(--color-line)] p-5", className)} {...props}>
      {legend && <legend className="px-1 text-sm font-medium text-[var(--color-paper)]">{legend}</legend>}
      <div className="mt-2 flex flex-col gap-3">{children}</div>
    </fieldset>
  );
}
