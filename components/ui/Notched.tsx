"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { roundedPath, type Shape } from "@/lib/shapes";

/**
 * Clips its children to a notched shape (see lib/shapes.ts).
 * The shape is rebuilt whenever the element resizes.
 * Pass a module-level shape function (not an inline one) so it stays stable.
 */
export function Notched({ shape, className, children }: { shape: Shape; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [d, setD] = useState<string | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.offsetWidth, h = el.offsetHeight; // offset* ignores transforms
      if (w && h) setD(roundedPath(shape(w, h)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shape]);

  return (
    <div ref={ref} className={className} style={d ? { clipPath: `path("${d}")` } : undefined}>
      {children}
    </div>
  );
}
