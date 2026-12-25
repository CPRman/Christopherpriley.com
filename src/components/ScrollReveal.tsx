import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "../hooks";

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  styleTilt,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "section" | "header";
  styleTilt?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced) {
      node.classList.add("is-revealed");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.add("is-revealed");
        observer.disconnect();
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${className}`}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          ...(styleTilt === undefined ? {} : { "--tilt": `${styleTilt}deg` }),
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
