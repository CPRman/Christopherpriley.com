const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

export function thumbUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function watchUrl(id: string, short = false): string {
  if (short) return `https://www.youtube.com/shorts/${id}`;
  return `https://www.youtube.com/watch?v=${id}`;
}

export function shortWatchUrl(id: string): string {
  return `https://youtu.be/${id}`;
}

export function embedUrl(id: string, autoplay = true): string | null {
  if (!VIDEO_ID.test(id)) return null;
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    rel: "0",
    playsinline: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
