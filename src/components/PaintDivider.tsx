export type DividerKind = "torn" | "drip" | "stroke";

export function PaintDivider({ kind, flip = false }: { kind: DividerKind; flip?: boolean }) {
  return (
    <div className={`paint-divider paint-divider-${kind} ${flip ? "is-flipped" : ""}`} aria-hidden="true">
      {kind === "torn" ? <TornEdge /> : null}
      {kind === "drip" ? <DripCurtain /> : null}
      {kind === "stroke" ? <StrokeBand /> : null}
    </div>
  );
}

function TornEdge() {
  return (
    <svg viewBox="0 0 1440 92" preserveAspectRatio="none" className="paint-divider-svg">
      <path
        fill="#120814"
        d="M0 28c48 18 86-10 132-4 52 7 78 28 128 22 46-6 70-30 118-24 54 7 78 32 130 26 50-6 74-34 126-28 48 6 76 30 124 24 50-6 78-32 128-26 46 6 74 28 122 22 50-6 76-30 126-22 42 6 78 24 126 18 40-6 78-22 120-16 28 4 52 14 80 12V92H0Z"
      />
      <path
        fill="#1a1024"
        d="M0 46c62 16 98-12 150-6 58 7 84 26 140 18 50-7 78-28 128-20 54 8 80 30 132 22 48-7 76-28 126-20 52 8 78 28 128 20 48-7 76-26 126-18 50 8 78 26 128 18 46-7 74-24 122-16 42 6 80 20 122 14 28-4 50-12 78-10V92H0Z"
      />
      <path
        fill="none"
        stroke="#ffd166"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        d="M0 34c54 14 92-8 140-2 56 7 82 24 136 16 48-7 74-26 124-18 52 8 78 26 128 18 46-7 74-24 124-16 50 8 76 24 126 16 46-7 74-22 122-14 42 6 80 18 120 12"
      />
      <path
        fill="#ff2d6a"
        fillOpacity="0.18"
        d="M0 58c70 10 110-8 164-2 60 7 90 18 148 12 52-6 80-16 130-10 54 7 82 16 134 10 48-6 76-14 126-8 52 6 80 14 130 8 48-6 76-12 126-6 44 5 78 12 122 8 30-3 54-8 80-6V92H0Z"
      />
    </svg>
  );
}

function DripCurtain() {
  return (
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="paint-divider-svg">
      <path fill="#0c0a12" d="M0 0h1440v28c-80 10-140-8-220 2-90 12-150 28-240 18-86-10-140-26-230-16-88 10-146 28-236 18-84-10-140-26-230-16C196 44 140 28 70 36 40 40 18 46 0 42Z" />
      <path
        fill="#3df0ff"
        fillOpacity="0.55"
        d="M86 24c0 18 4 46 2 62 8-8 10-28 8-46 6 22 4 48 10 64 4-18 2-40 6-58 4 20 2 42 8 58 6-16 4-38 8-56"
      />
      <path
        fill="#ff2d6a"
        fillOpacity="0.62"
        d="M248 22c2 22-2 50 4 70 8-14 6-40 10-60 4 24 0 50 8 68 6-16 4-42 8-62 4 22 2 46 8 64"
      />
      <path
        fill="#b650ff"
        fillOpacity="0.58"
        d="M430 20c0 26 6 52 2 74 8-12 8-38 12-58 4 24 2 50 8 68 6-18 4-44 8-64 4 22 2 46 8 64"
      />
      <path
        fill="#ffd166"
        fillOpacity="0.5"
        d="M612 26c2 20-2 46 4 66 8-14 6-38 10-58 4 22 2 46 8 64 6-16 4-40 8-58 4 20 2 42 8 58"
      />
      <path
        fill="#3df0ff"
        fillOpacity="0.5"
        d="M804 22c0 24 6 50 2 72 8-12 8-36 12-56 4 22 2 48 8 66 6-16 4-42 8-62 4 20 2 44 8 62"
      />
      <path
        fill="#ff2d6a"
        fillOpacity="0.55"
        d="M996 24c2 22-2 48 4 68 8-14 6-40 10-60 4 24 0 50 8 68 6-16 4-42 8-62 4 22 2 46 8 64"
      />
      <path
        fill="#b6ff3b"
        fillOpacity="0.42"
        d="M1188 20c0 26 6 52 2 74 8-12 8-38 12-58 4 24 2 50 8 68 6-18 4-44 8-64 4 22 2 46 8 64"
      />
      <path
        fill="none"
        stroke="#fff6ea"
        strokeOpacity="0.22"
        strokeWidth="2"
        d="M0 18c120 16 220-10 340 2 130 14 230 28 360 16 140-14 240-30 370-16 120 12 230 24 370 8"
      />
    </svg>
  );
}

function StrokeBand() {
  return (
    <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="paint-divider-svg">
      <path fill="#120814" d="M0 18 1440 0v84H0Z" />
      <path
        fill="none"
        stroke="#ff2d6a"
        strokeWidth="10"
        strokeLinecap="round"
        strokeOpacity="0.55"
        d="M-20 62C180 18 360 78 560 34c180-40 340 36 540-8 140-30 250 18 380-6"
      />
      <path
        fill="none"
        stroke="#3df0ff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeOpacity="0.5"
        d="M-30 48C190 8 390 70 590 28c190-40 350 30 550-10 130-26 240 16 360-4"
      />
      <path
        fill="none"
        stroke="#ffd166"
        strokeWidth="4"
        strokeLinecap="round"
        strokeOpacity="0.55"
        d="M-10 70C200 30 380 86 590 46c190-36 360 28 560-12 120-24 220 14 330-2"
      />
      <path
        fill="none"
        stroke="#b650ff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeOpacity="0.4"
        d="M-40 36C160 4 340 58 540 22c180-34 340 26 540-8 140-24 250 12 400-6"
      />
    </svg>
  );
}
