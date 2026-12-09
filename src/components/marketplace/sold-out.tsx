/** Sello "Sold Out" que se superpone a la foto de un producto agotado. */
export function SoldOutStamp({ large = false }: { large?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/25">
      <div
        className={
          "-rotate-[8deg] border-[3px] border-cream bg-orange text-center text-forest shadow-[0_10px_30px_rgba(0,0,0,.25)] " +
          (large ? "px-9 py-4" : "px-6 py-2.5")
        }
      >
        <div className={"font-display leading-[.9] " + (large ? "text-[clamp(54px,7vw,92px)]" : "text-[clamp(38px,3.6vw,52px)]")}>
          Sold Out
        </div>
        <div className={"mt-1 font-extrabold tracking-[.28em] uppercase " + (large ? "text-[11px]" : "text-[8.5px]")}>
          Agotado · Vuelve pronto
        </div>
      </div>
    </div>
  );
}
