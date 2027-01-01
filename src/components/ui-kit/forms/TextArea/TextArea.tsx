import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

export function TextArea({ className, rows = 4, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn("pui-field resize-y", className)} {...props} />;
}
