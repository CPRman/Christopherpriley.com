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
        d="M0 31.1 L40 43.1 L80 34.2 L120 18.4 L160 27.4 L200 21.0 L240 13.2 L280 12.1 L320 33.2 L360 30.5 L400 27.8 L440 38.3 L480 38.7 L520 28.5 L560 11.0 L600 21.5 L640 20.4 L680 16.5 L720 16.1 L760 37.5 L800 43.3 L840 27.4 L880 32.6 L920 31.8 L960 22.7 L1000 6.1 L1040 19.3 L1080 23.4 L1120 22.4 L1160 29.4 L1200 39.5 L1240 43.3 L1280 23.3 L1320 24.7 L1360 24.5 L1400 19.1 L1440 5.0 V110 H0 Z"
      />
      <path
        fill="#2a1630"
        d="M0 47.8 L40 58.7 L80 51.6 L120 37.3 L160 45.7 L200 39.4 L240 33.3 L280 31.7 L320 50.3 L360 47.3 L400 45.5 L440 55.1 L480 54.8 L520 46.6 L560 30.9 L600 40.5 L640 38.7 L680 36.0 L720 35.0 L760 53.9 L800 59.4 L840 45.0 L880 50.1 L920 48.7 L960 41.4 L1000 26.5 L1040 38.4 L1080 41.2 L1120 40.9 L1160 47.5 L1200 55.4 L1240 59.3 L1280 41.4 L1320 43.1 L1360 42.3 L1400 38.3 L1440 25.4 V110 H0 Z"
      />
      <path
        fill="none"
        stroke="#ffd166"
        strokeOpacity="0.55"
        strokeWidth="2"
        d="M0 38.5 L40 49.9 L80 41.9 L120 26.8 L160 35.6 L200 29.2 L240 22.2 L280 20.9 L320 40.8 L360 37.9 L400 35.7 L440 45.7 L480 45.8 L520 36.5 L560 19.9 L600 30.0 L640 28.6 L680 25.3 L720 24.6 L760 44.7 L800 50.4 L840 35.2 L880 40.4 L920 39.2 L960 31.1 L1000 15.3 L1040 27.9 L1080 31.3 L1120 30.6 L1160 37.4 L1200 46.4 L1240 50.3 L1280 31.4 L1320 32.9 L1360 32.4 L1400 27.7 L1440 14.2"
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
