"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChristmasBow } from "@/components/shared/christmas";
import { money } from "@/lib/catalog";
import { PROMO, promoActive } from "@/lib/promo";

/** Pop-up de la promoción de inauguración: aparece solo la primera visita. */
export function PromoPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!promoActive() || pathname?.startsWith("/admin")) return;
    let seen = false;
    try {
      seen = localStorage.getItem(PROMO.STORAGE_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, [pathname]);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(PROMO.STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-forest/75 p-4 backdrop-blur-[3px] [animation:fadeIn_.3s_ease_both]"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[460px] border border-orange/60 bg-forest px-[clamp(22px,5vw,40px)] pt-[54px] sm:pt-[46px] pb-[clamp(26px,5vw,36px)] text-center text-cream shadow-[0_30px_80px_rgba(0,0,0,.5)]"
      >
        <ChristmasBow className="pointer-events-none absolute -top-[clamp(44px,8vw,58px)] -left-[clamp(12px,4vw,60px)] w-[clamp(100px,24vw,140px)] rotate-[-24deg] drop-shadow-[0_8px_14px_rgba(0,0,0,.45)]" />
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          className="absolute top-2.5 right-2.5 flex size-10 items-center justify-center text-[22px] leading-none text-cream/70 transition-colors hover:text-orange"
        >
          ✕
        </button>

        <div className="text-[10.5px] font-bold tracking-[.26em] text-orange uppercase">{PROMO.TITLE}</div>
        <h2 id="promo-title" className="mt-3 font-display text-[clamp(40px,9vw,58px)] leading-[.9]">
          Todos los productos a
        </h2>
        <div className="mt-1 font-display text-[clamp(64px,15vw,96px)] leading-[.9] text-orange">{money(PROMO.PRICE)}</div>
        <p className="mx-auto mt-4 max-w-[320px] text-[13px] leading-[1.6] text-cream/75">
          Celebramos el lanzamiento de nuestra página web con un precio único en toda la tienda.
        </p>
        <p className="mt-3 text-[10.5px] font-semibold tracking-[.16em] text-cream/55 uppercase">
          Promoción válida {PROMO.RANGE.charAt(0).toLowerCase() + PROMO.RANGE.slice(1)}.
        </p>

        <Link
          href="/marketplace"
          onClick={close}
          className="mt-6 inline-flex items-center gap-3 bg-orange px-7 py-4 text-[12px] font-extrabold tracking-[.2em] text-forest uppercase transition-opacity hover:opacity-90"
        >
          Ver productos <span className="text-[15px]">→</span>
        </Link>
        <button
          type="button"
          onClick={close}
          className="mt-3 block w-full text-[11px] font-semibold tracking-[.14em] text-cream/55 uppercase underline-offset-4 hover:underline"
        >
          Seguir navegando
        </button>
      </div>
    </div>
  );
}
