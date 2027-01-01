import { createContext, useState, type ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export const DisclosureGroupContext = createContext<{ expandedKeys: string[]; toggle: (key: string) => void } | null>(null);

export interface DisclosureGroupProps {
  children: ReactNode;
  allowsMultipleExpanded?: boolean;
  defaultExpandedKeys?: string[];
  className?: string;
}

/** Coordinates a set of `Disclosure`s — single-open (accordion-style) by default, or multiple at once. */
export function DisclosureGroup({ children, allowsMultipleExpanded = false, defaultExpandedKeys = [], className }: DisclosureGroupProps) {
  const [expandedKeys, setExpandedKeys] = useState<string[]>(defaultExpandedKeys);

  function toggle(key: string) {
    setExpandedKeys((prev) => {
      const isOpen = prev.includes(key);
      if (allowsMultipleExpanded) return isOpen ? prev.filter((k) => k !== key) : [...prev, key];
      return isOpen ? [] : [key];
    });
  }

  return (
    <div className={cn("rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5", className)}>
      <DisclosureGroupContext.Provider value={{ expandedKeys, toggle }}>{children}</DisclosureGroupContext.Provider>
    </div>
  );
}
