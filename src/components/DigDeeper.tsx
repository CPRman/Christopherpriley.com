import type { ReactNode } from "react";

export function DigDeeper({
  label = "Dig deeper",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <details className="dig-deeper">
      <summary>
        <span className="dig-kicker">Unlock the story</span>
        <span>{label}</span>
      </summary>
      <div className="dig-body">{children}</div>
    </details>
  );
}
