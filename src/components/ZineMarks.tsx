export function SprayCrown({ className = "" }: { className?: string }) {
  return (
    <svg className={`zine-mark spray-crown ${className}`} viewBox="0 0 120 48" aria-hidden="true">
      <path
        fill="none"
        stroke="#ffd166"
        strokeWidth="2.4"
        strokeLinecap="round"
        d="M12 34 28 12l16 18 16-22 16 22 16-18 16 22"
      />
      <circle cx="28" cy="12" r="2.4" fill="#ff2d6a" />
      <circle cx="60" cy="8" r="2.6" fill="#3df0ff" />
      <circle cx="92" cy="12" r="2.4" fill="#b6ff3b" />
    </svg>
  );
}

export function SprayArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`zine-mark spray-arrow ${className}`} viewBox="0 0 88 36" aria-hidden="true">
      <path
        fill="none"
        stroke="#3df0ff"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M6 20c18-12 36 8 54-4 8-5 14-4 20 2"
      />
      <path fill="none" stroke="#3df0ff" strokeWidth="2.6" strokeLinecap="round" d="M68 10l14 10-16 8" />
    </svg>
  );
}

export function SprayUnderline({ className = "" }: { className?: string }) {
  return (
    <svg className={`zine-mark spray-underline ${className}`} viewBox="0 0 220 18" aria-hidden="true">
      <path
        fill="none"
        stroke="#ff2d6a"
        strokeWidth="3.2"
        strokeLinecap="round"
        d="M4 10c36-8 70 6 108-2 34-7 68 6 104-1"
      />
    </svg>
  );
}

export function ChromeSeal({ label }: { label: string }) {
  return (
    <div className="chrome-seal" aria-hidden="true">
      <span className="chrome-seal-ring" />
      <span className="chrome-seal-label">{label}</span>
    </div>
  );
}

export function CornerCrop({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      width={1600}
      height={900}
      className={`corner-crop ${className}`}
      decoding="async"
    />
  );
}
