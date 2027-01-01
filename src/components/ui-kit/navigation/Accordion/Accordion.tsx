import type { ReactNode } from "react";
import { DisclosureGroup } from "../DisclosureGroup/DisclosureGroup";
import { Disclosure } from "../Disclosure/Disclosure";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowsMultipleExpanded?: boolean;
  defaultExpandedKeys?: string[];
  className?: string;
}

/** The data-driven, ready-made accordion — `DisclosureGroup` + `Disclosure` wired up from a plain `items` list. */
export function Accordion({ items, allowsMultipleExpanded = false, defaultExpandedKeys, className }: AccordionProps) {
  return (
    <DisclosureGroup allowsMultipleExpanded={allowsMultipleExpanded} defaultExpandedKeys={defaultExpandedKeys} className={className}>
      {items.map((item) => (
        <Disclosure key={item.id} id={item.id} title={item.title}>
          {item.content}
        </Disclosure>
      ))}
    </DisclosureGroup>
  );
}
