"use client";
import { inView } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    return inView(section, () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      section.animate(
        [
          { transform: "translateY(14px)", opacity: 0.72 },
          { transform: "none", opacity: 1 },
        ],
        {
          duration: 380,
          delay: delay * 1000,
          easing: "ease-out",
          fill: "backwards",
        },
      );
    });
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}
