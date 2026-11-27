export default function ScanReticle() {
  const corner = "absolute size-10 border-gold";

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6">
      <div className="relative size-60 sm:size-72">
        <span className={`${corner} left-0 top-0 rounded-tl-md border-l-2 border-t-2`} />
        <span className={`${corner} right-0 top-0 rounded-tr-md border-r-2 border-t-2`} />
        <span
          className={`${corner} bottom-0 left-0 rounded-bl-md border-b-2 border-l-2`}
        />
        <span
          className={`${corner} bottom-0 right-0 rounded-br-md border-b-2 border-r-2`}
        />
        <span className="absolute inset-x-4 top-1/2 h-px animate-pulse bg-gold/80 shadow-[0_0_12px_rgb(201_162_75/0.9)]" />
      </div>
      <p className="glass rounded-full px-4 py-2 text-sm text-ivory">
        Point at the exhibit QR code
      </p>
    </div>
  );
}
