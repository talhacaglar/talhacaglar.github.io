"use client";

import { useState } from "react";

/** Copies `text`; says "copied" for a moment. */
export function CopyButton({
  text,
  className,
  title,
  children,
}: {
  text: string;
  className: string;
  title?: string;
  children: React.ReactNode;
}) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className={className}
      title={title}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          return;
        }
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? "copied" : children}
    </button>
  );
}
