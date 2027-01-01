import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  renderLink?: (item: BreadcrumbItem, children: ReactNode) => ReactNode;
}

/** A trail of links with the current page last (no href, `aria-current="page"`). Pass `renderLink` to use your router's `<Link>`. */
export function Breadcrumbs({ items, className, renderLink }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-2 text-sm", className)}>
      <ol className="flex items-center gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          const content = isLast || !item.href ? (
            <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-[var(--color-paper)]" : "text-[var(--color-muted)]"}>
              {item.label}
            </span>
          ) : renderLink ? (
            renderLink(item, item.label)
          ) : (
            <a href={item.href} className="pui-focus-ring rounded text-[var(--color-muted)] hover:text-[var(--color-paper)]">
              {item.label}
            </a>
          );
          return (
            <li key={i} className="flex items-center gap-2">
              {content}
              {!isLast && <span className="text-[var(--color-faint)]">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
