import { ErrorMessage } from "../ErrorMessage/ErrorMessage";

export interface FieldErrorProps {
  errors?: string[];
  className?: string;
}

/** Renders the first of a field's validation errors, or nothing — the data-driven sibling of the static `ErrorMessage`. */
export function FieldError({ errors, className }: FieldErrorProps) {
  if (!errors || errors.length === 0) return null;
  return <ErrorMessage className={className}>{errors[0]}</ErrorMessage>;
}
