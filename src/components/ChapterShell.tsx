import type { ReactNode } from "react";

export function ChapterShell({
  numeral,
  kicker,
  children,
}: {
  numeral: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <div className="chapter-shell">
      <p className="chapter-numeral" aria-hidden="true">
        <span className="chapter-numeral-code">{numeral}</span>
        <span className="chapter-numeral-kicker">{kicker}</span>
      </p>
      <p className="chapter-mobile-kicker reveal is-revealed">
        <span>{numeral}</span> {kicker}
      </p>
      {children}
    </div>
  );
}
