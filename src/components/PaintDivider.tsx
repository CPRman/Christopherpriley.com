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
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="paint-divider-svg">
      <path
        fill="#efe4cf"
        d="M0 28c18-16 34 10 52-4 16-14 28 18 50 2 20-16 30 14 54-2 18-12 36 20 58 4 22-16 28 12 52-4 16-12 40 18 62 0 18-14 34 16 56-2 20-16 32 14 54 0 18-12 38 18 60 2 16-14 34 12 56-4 20-16 28 16 52 0 18-14 36 14 58-2 20-16 30 16 54 2 18-12 38 18 60 0 16-14 34 14 56-2 22-16 28 12 52-4 18-12 40 18 62 2 16-14 32 12 54-4 20-16 30 16 52 0 18-12 36 14 58-2 18-14 28 12 40-2v82H0Z"
      />
      <path
        fill="#2a1630"
        d="M0 46c22-10 40 16 64 2 18-12 34 14 56-2 20-14 28 16 52 2 18-12 38 16 60 0 16-12 36 18 58 2 20-14 30 12 52-2 18-10 40 16 62 0 16-12 34 14 56-2 22-14 28 14 52 0 18-12 36 16 58 2 20-14 32 12 54-2 16-10 38 16 60 2 18-12 34 14 56-2 20-14 28 12 52 0 18-12 40 16 62 2 16-12 32 14 54-2 22-14 30 12 46 0v64H0Z"
      />
      <path
        fill="none"
        stroke="#ffd166"
        strokeOpacity="0.55"
        strokeWidth="2"
        d="M0 40c22-12 40 14 64 0 18-12 34 16 56 0 20-14 28 14 52 0 18-12 38 16 60 0 16-12 36 16 58 0 20-14 30 14 52 0 18-12 40 16 62 2 16-12 34 14 56 0 22-14 28 12 52-2 18-12 36 16 58 2 20-14 32 14 54 0 16-12 38 16 60 2 18-12 34 12 56-2 20-14 28 14 52 0 18-12 40 16 62 2 16-12 32 12 54-2 22-14 30 14 46 0"
      />
    </svg>
  );
}

const DRIPS = [
  { left: "3%", color: "#3df0ff", height: 58, width: 16 },
  { left: "9%", color: "#ff2d6a", height: 42, width: 13 },
  { left: "15%", color: "#b650ff", height: 74, width: 18 },
  { left: "22%", color: "#ffd166", height: 50, width: 14 },
  { left: "28%", color: "#3df0ff", height: 66, width: 17 },
  { left: "35%", color: "#ff2d6a", height: 46, width: 13 },
  { left: "41%", color: "#b650ff", height: 80, width: 19 },
  { left: "48%", color: "#b6ff3b", height: 54, width: 14 },
  { left: "54%", color: "#3df0ff", height: 70, width: 17 },
  { left: "61%", color: "#ffd166", height: 40, width: 12 },
  { left: "67%", color: "#ff2d6a", height: 76, width: 18 },
  { left: "74%", color: "#b650ff", height: 48, width: 14 },
  { left: "80%", color: "#3df0ff", height: 64, width: 16 },
  { left: "86%", color: "#ffd166", height: 44, width: 13 },
  { left: "92%", color: "#ff2d6a", height: 72, width: 18 },
  { left: "97%", color: "#b650ff", height: 52, width: 14 },
];

function DripCurtain() {
  return (
    <div className="drip-curtain">
      <div className="drip-lip" />
      {DRIPS.map((drip) => (
        <span
          key={`${drip.left}-${drip.color}`}
          className="paint-drip"
          style={{
            left: drip.left,
            width: drip.width,
            height: drip.height,
            background: drip.color,
            boxShadow: `0 0 12px ${drip.color}`,
          }}
        />
      ))}
    </div>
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
