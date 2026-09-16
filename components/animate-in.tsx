"use client";
import { useEffect, useRef, ReactNode } from "react";

interface AnimateInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "fade";
}

export default function AnimateIn({ children, className = "", delay = 0, from = "up" }: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("is-visible");
          }, delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const initial =
    from === "up"   ? "translateY(18px)" :
    from === "left" ? "translateX(-18px)" :
                      "translateY(0)";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: 0,
        transform: initial,
        transition: `opacity 0.55s ease-out, transform 0.55s ease-out`,
      }}
      data-animate={from}
    >
      <style>{`.is-visible[data-animate] { opacity: 1 !important; transform: none !important; }`}</style>
      {children}
    </div>
  );
}
