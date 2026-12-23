export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="display text-2xl tracking-[0.18em] text-gold md:text-3xl">
            {item}
            <span className="mx-4 text-hot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
