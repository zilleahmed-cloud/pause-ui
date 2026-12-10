import { EmailCaptureForm } from "../../primitives/EmailCaptureForm/EmailCaptureForm";

export interface FooterLinkColumn {
  heading: string;
  links: { label: string; href: string; active?: boolean }[];
}

export interface FooterProps {
  brand?: string;
  columns?: FooterLinkColumn[];
  copyright?: string;
}

const defaultColumns: FooterLinkColumn[] = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "#", active: true },
      { label: "About", href: "#" },
      { label: "Features", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Integration", href: "#" },
    ],
  },
  {
    heading: "Inner Pages",
    links: [
      { label: "Pricing Single", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "404", href: "#" },
    ],
  },
  {
    heading: "Other Pages",
    links: [
      { label: "Early Access", href: "#" },
      { label: "Terms & Conditions", href: "#" },
    ],
  },
  {
    heading: "Utility Pages",
    links: [
      { label: "Style Guide", href: "#" },
      { label: "License", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
];

const socials = [
  { label: "Facebook", path: "M13 22v-8h3l1-4h-4V7c0-1 .5-2 2-2h2V1h-3c-3 0-5 2-5 5v4H6v4h3v8z" },
  {
    label: "Instagram",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm5.5-1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
  },
  { label: "X", path: "M3 3l7.5 9L3.5 21h2.3l6-6.7 4.7 6.7H21l-7.8-9.4L20 3h-2.3l-5.6 6.2L7.6 3z" },
  {
    label: "LinkedIn",
    path: "M4.5 3A1.5 1.5 0 1 0 4.5 6 1.5 1.5 0 0 0 4.5 3zM3 8h3v13H3zM9 8h3v2a3.5 3.5 0 0 1 3-1.6c3 0 4 2 4 5.2V21h-3v-6.3c0-1.5-.5-2.5-1.8-2.5-1 0-1.6.7-1.9 1.3-.1.3-.1.6-.1 1V21H9z",
  },
];

/** Full site footer: brand + newsletter, four link columns, bottom bar with socials. */
export function Footer({ brand = "Brandmark", columns = defaultColumns, copyright }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl px-6 pb-10 pt-24 text-left">
      <div className="flex items-center gap-2 text-2xl font-light text-white light:text-[#15140f]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white/60 light:text-black/50" fill="currentColor">
          <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
        </svg>
        {brand}
      </div>

      <div className="mt-6 max-w-md">
        <EmailCaptureForm buttonLabel="Send Now" />
      </div>

      <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
        {columns.map((col) => (
          <div key={col.heading}>
            <p className="text-sm text-white/40 light:text-black/40">{col.heading}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={
                      l.active
                        ? "text-sm text-white light:text-[#15140f]"
                        : "text-sm text-white/55 hover:text-white light:text-black/55 light:hover:text-black"
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center gap-6 border-t border-[var(--color-line)] pt-6 md:flex-row md:justify-between">
        <p className="text-xs text-white/40 light:text-black/40">{copyright ?? `© Copyright ${year}`}</p>
        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href="#"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/60 hover:bg-white/10 hover:text-white light:bg-black/5 light:text-black/50 light:hover:bg-black/10 light:hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
