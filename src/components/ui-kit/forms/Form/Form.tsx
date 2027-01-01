import type { FormHTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

/** A `<form>` laid out for stacked fields — calls `onSubmit` with the native event already prevented-defaulted up to the caller. */
export function Form({ className, ...props }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cn("flex flex-col gap-5", className)} {...props} />;
}
