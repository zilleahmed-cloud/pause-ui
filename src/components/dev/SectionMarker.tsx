import { createContext, useContext, useState, type ReactNode } from "react";

const DevLabelsContext = createContext(false);

/** Wrap a page with this to enable the "Show section labels" dev toggle for its SectionMarkers. */
export function DevLabelsProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);

  return (
    <DevLabelsContext.Provider value={show}>
      {children}
      <button
        onClick={() => setShow((s) => !s)}
        className="fixed bottom-4 right-4 z-50 rounded-full border border-white/20 bg-black/85 px-4 py-2 text-xs font-medium text-white backdrop-blur hover:bg-black"
      >
        {show ? "Hide section labels" : "Show section labels"}
      </button>
    </DevLabelsContext.Provider>
  );
}

/** Dev-only wrapper: outlines `children` and tags it with `name` when the DevLabelsProvider toggle is on. */
export function SectionMarker({ name, children }: { name: string; children: ReactNode }) {
  const show = useContext(DevLabelsContext);

  return (
    <div className="relative">
      {show && (
        <span className="absolute left-2 top-2 z-40 rounded bg-fuchsia-500 px-2 py-0.5 text-[10px] font-medium text-white">
          {name}
        </span>
      )}
      <div className={show ? "outline outline-1 outline-dashed outline-fuchsia-500/60 outline-offset-[-1px]" : undefined}>
        {children}
      </div>
    </div>
  );
}
