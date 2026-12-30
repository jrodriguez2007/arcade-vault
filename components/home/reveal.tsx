"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = { className: string; children: ReactNode };

/** Sección que aparece una sola vez, al entrar en pantalla. Sin JavaScript se ve siempre: ver globals.css. */
export function Reveal({ className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (shown || !section) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setShown(true));
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setShown(true);
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <section ref={ref} className={`${className} reveal${shown ? " in" : ""}`}>
      {children}
    </section>
  );
}
