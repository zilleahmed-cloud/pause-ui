import { useContext, useId, useState, type ReactNode } from "react";
import { DisclosureGroupContext } from "../DisclosureGroup/DisclosureGroup";
import { cn } from "../../../../lib/cn";

export interface DisclosureProps {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}

/** A single labeled collapsible section — standalone, or coordinated by a parent `DisclosureGroup`. */
export function Disclosure({ id, title, children, defaultExpanded = false, className }: DisclosureProps) {
  const autoId = useId();
  const key = id ?? autoId;
  const group = useContext(DisclosureGroupContext);
  const [localExpanded, setLocalExpanded] = useState(defaultExpanded);

  const expanded = group ? group.expandedKeys.includes(key) : localExpanded;
  const toggle = () => (group ? group.toggle(key) : setLocalExpanded((e) => !e));
  const panelId = `${key}-panel`;

  return (
    <div className={cn("border-b border-[var(--color-line)] last:border-b-0", className)}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={toggle}
        className="pui-focus-ring flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[var(--color-paper)]"
      >
        {title}
        <svg
          viewBox="0 0 24 24"
          className={cn("h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform", expanded && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {expanded && (
        <div id={panelId} className="pb-4 text-sm text-[var(--color-muted)]">
          {children}
        </div>
      )}
    </div>
  );
}
