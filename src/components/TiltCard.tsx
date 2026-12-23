import { useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "../hooks";

export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ "--rx": "0deg", "--ry": "0deg" } as CSSProperties}
      onMouseMove={(event) => {
        if (reduced) return;
        const node = ref.current;
        if (!node) return;
        const box = node.getBoundingClientRect();
        const px = (event.clientX - box.left) / box.width;
        const py = (event.clientY - box.top) / box.height;
        node.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
        node.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
      }}
      onMouseLeave={reset}
    >
      {children}
    </div>
  );
}
