const words = [
  "Street",
  "Classy",
  "Timeless",
  "Uncompromising Quality",
  "The Fashion District",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-light italic leading-none tracking-[-0.03em] sm:px-12">
            {w}
          </span>
          <span className="h-2 w-2 rotate-45 bg-gold" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-paper/10 bg-ink py-7 text-paper sm:py-9">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
