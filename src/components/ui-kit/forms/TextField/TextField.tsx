import { useId, type InputHTMLAttributes } from "react";
import { Label } from "../Label/Label";
import { Description } from "../Description/Description";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { Input } from "../Input/Input";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
}

/** `Label` + `Input` + optional `Description`/`ErrorMessage`, wired together by id — the common case. */
export function TextField({ label, description, error, id, className, ...props }: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = description ? `${fieldId}-desc` : undefined;
  const errId = error ? `${fieldId}-err` : undefined;

  return (
    <div className={className}>
      {label && <Label htmlFor={fieldId}>{label}</Label>}
      <Input
        id={fieldId}
        aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
        aria-invalid={!!error}
        {...props}
      />
      {description && <Description id={descId}>{description}</Description>}
      {error && <ErrorMessage id={errId}>{error}</ErrorMessage>}
    </div>
  );
}
