import { useState } from "react";

export function FlipCompare({
  muralSrc,
  muralAlt,
  originalSrc,
  originalAlt,
  originalCaption,
  title,
}: {
  muralSrc: string;
  muralAlt: string;
  originalSrc: string;
  originalAlt: string;
  originalCaption: string;
  title: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-wrap iridescent-frame sticker-tape">
      <button
        type="button"
        className={`flip-card ${flipped ? "is-flipped" : ""}`}
        aria-pressed={flipped}
        onClick={() => setFlipped((value) => !value)}
      >
        <span className="flip-face flip-front">
          <img src={muralSrc} alt={muralAlt} width={1600} height={900} />
          <span className="flip-hint">Tap to flip · chrome mural</span>
          <span className="flip-badge">Chrome mural · tap to reveal recovered original</span>
        </span>
        <span className="flip-face flip-back">
          <img src={originalSrc} alt={originalAlt} />
          <span className="flip-hint">Tap to return · recovered original</span>
          <span className="flip-badge">Recovered original · tap to return to mural</span>
        </span>
      </button>
      <p className="copy-scrim mt-3 p-3 text-sm text-muted">
        {title}. {flipped ? originalCaption : "The chrome mural leads. The recovered original stays one tap away."}
      </p>
    </div>
  );
}
