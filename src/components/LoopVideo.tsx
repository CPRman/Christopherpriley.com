import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks";

export function LoopVideo({
  src,
  poster,
  title,
  className,
}: {
  src: string;
  poster: string;
  title: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (reduced) {
      video.pause();
      return;
    }
    const play = () => {
      void video.play().catch(() => undefined);
    };
    play();
  }, [reduced, src]);

  if (reduced) {
    return <img src={poster} alt={title} className={className} />;
  }

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      preload="metadata"
      aria-label={title}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
