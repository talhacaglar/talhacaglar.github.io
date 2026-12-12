"use client";

import { useEffect, useRef } from "react";

/** A project's looping drawing (src/lib/emblems.js); `offset` keeps neighbours out of step. */
export function Emblem({ id, offset = 0 }: { id: string; offset?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    import("@/lib/emblems").then(({ mountEmblem }) => {
      if (!cancelled && canvas.current) stop = mountEmblem(canvas.current, id, offset);
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, [id, offset]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
