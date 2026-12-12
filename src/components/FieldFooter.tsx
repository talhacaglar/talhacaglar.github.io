"use client";

import { useEffect, useRef } from "react";

/** The footer: a dot field that spells "clar", with blobs rising out of it (src/lib/field.js). */
export function FieldFooter() {
  const host = useRef<HTMLElement>(null);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    import("@/lib/field").then(({ mountField }) => {
      if (cancelled || !host.current) return;
      // next/font renames the family, so take it from the variable it sets.
      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-hanken").trim();
      stop = mountField(host.current, {
        palette: "vivid",
        dot: 2.6,
        word: "clar",
        wordFont: `600 {size}px ${family || "system-ui"}, system-ui, sans-serif`,
      });
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <footer className="field" ref={host}>
      <div className="wrap hint mono">
        <span>© 2026</span>
      </div>
    </footer>
  );
}
