"use client";

import { useCallback, useState } from "react";

/**
 * Returns [ref, inView]. `inView` flips to true once, the first time the element
 * scrolls into view, then the observer disconnects.
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const [inView, setInView] = useState(false);

  const ref = useCallback(
    (node: T | null) => {
      if (!node) return;
      if (typeof IntersectionObserver === "undefined") {
        setInView(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        },
        { threshold },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [threshold],
  );

  return [ref, inView] as const;
}
