import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks";

type SprayDot = {
  x: number;
  y: number;
  r: number;
  life: number;
  decay: number;
  color: string;
};

const SPRAY_COLORS = ["#3df0ff", "#ff2d6a", "#b650ff", "#ffd166", "#e8f7ff", "#b6ff3b"];

export function StudioModes() {
  const reduced = useReducedMotion();
  const [uv, setUv] = useState(false);
  const [spray, setSpray] = useState(false);
  const [open, setOpen] = useState(() => (typeof window === "undefined" ? true : window.innerWidth >= 768));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<SprayDot[]>([]);
  const pointerRef = useRef({ x: -999, y: -999, drawing: false });
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("uv-mode", uv);
    return () => document.documentElement.classList.remove("uv-mode");
  }, [uv]);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!uv || !spotlight) return;

    const move = (event: PointerEvent) => {
      spotlight.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      spotlight.dataset.active = "true";
    };
    const leave = () => {
      spotlight.dataset.active = "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, [uv]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !spray) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = (x: number, y: number) => {
      const count = reduced ? 3 : 9;
      for (let i = 0; i < count; i += 1) {
        dotsRef.current.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          r: Math.random() * 2.4 + 0.6,
          life: 1,
          decay: reduced ? 0.08 : Math.random() * 0.018 + 0.012,
          color: SPRAY_COLORS[Math.floor(Math.random() * SPRAY_COLORS.length)],
        });
      }
      if (dotsRef.current.length > 900) {
        dotsRef.current.splice(0, dotsRef.current.length - 900);
      }
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const next: SprayDot[] = [];
      for (const dot of dotsRef.current) {
        dot.life -= dot.decay;
        if (dot.life <= 0) continue;
        ctx.beginPath();
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = Math.max(0, dot.life) * 0.85;
        ctx.shadowColor = dot.color;
        ctx.shadowBlur = reduced ? 0 : 10;
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fill();
        next.push(dot);
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      dotsRef.current = next;
      frame = window.requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent) => {
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
      if (event.pointerType === "mouse" || pointerRef.current.drawing || event.buttons > 0) {
        paint(event.clientX, event.clientY);
      }
    };
    const onDown = (event: PointerEvent) => {
      pointerRef.current.drawing = true;
      paint(event.clientX, event.clientY);
    };
    const onUp = () => {
      pointerRef.current.drawing = false;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      dotsRef.current = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [spray, reduced]);

  const clearSpray = () => {
    dotsRef.current = [];
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <>
      {uv ? <div ref={spotlightRef} className="uv-spotlight" data-active="false" aria-hidden="true" /> : null}
      <canvas
        ref={canvasRef}
        className={`spray-canvas ${spray ? "is-on" : ""}`}
        aria-hidden="true"
      />
      <div className={`studio-pill ${open ? "is-open" : ""}`}>
        <button
          type="button"
          className="studio-pill-toggle"
          aria-expanded={open}
          aria-controls="studio-modes"
          onClick={() => setOpen((value) => !value)}
        >
          Studio
        </button>
        {open ? (
          <div id="studio-modes" className="studio-pill-body" role="group" aria-label="Art studio modes">
            <button
              type="button"
              className={`studio-chip ${uv ? "is-on uv-chip" : ""}`}
              aria-pressed={uv}
              onClick={() => setUv((value) => !value)}
            >
              UV Blacklight
            </button>
            <button
              type="button"
              className={`studio-chip ${spray ? "is-on spray-chip" : ""}`}
              aria-pressed={spray}
              onClick={() => setSpray((value) => !value)}
            >
              Neon Spray
            </button>
            <button
              type="button"
              className="studio-chip studio-chip-quiet"
              onClick={() => {
                clearSpray();
                setSpray(false);
              }}
            >
              Clear / Off
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
