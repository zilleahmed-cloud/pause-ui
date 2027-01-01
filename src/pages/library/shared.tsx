import type { ReactNode } from "react";
import { ThemeProvider } from "../../components/theme/ThemeProvider";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { LibrarySubNav } from "./LibrarySubNav";

export function Card({ name, description, children, className }: { name: string; description: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 ${className ?? ""}`}>
      <div className="text-left">
        <p className="font-mono text-xs text-[var(--color-amber)]">{`<${name} />`}</p>
        <p className="mt-1 text-sm text-white/50 light:text-black/50">{description}</p>
      </div>
      <div className="flex flex-1 items-center justify-center py-4">{children}</div>
    </div>
  );
}

export function NavSample({ name, description, children }: { name: string; description: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-left">
      <div>
        <p className="font-mono text-xs text-[var(--color-amber)]">{`<${name} />`}</p>
        <p className="mt-1 text-sm text-white/50 light:text-black/50">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="text-left">
      <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">{title}</h1>
      {description && <p className="mt-2 max-w-2xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">{description}</p>}
    </div>
  );
}

/** Shared chrome for every /library/* page: theme, navbar, category sub-nav, and the centered content column. */
export function LibraryPageShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <LibrarySubNav />
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </ThemeProvider>
  );
}
