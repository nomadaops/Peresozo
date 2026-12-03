// Promoción de inauguración del sitio web.
// Todos los productos a un precio único; el precio anterior se muestra tachado.
// Para apagar la promoción antes de tiempo, poné ACTIVE en false.

export const PROMO = {
  ACTIVE: true,
  PRICE: 20000,
  // Fin de la promoción: 31 de diciembre, 23:59 hora de Costa Rica (UTC-6).
  ENDS_AT: Date.parse("2026-12-31T23:59:59-06:00"),
  TITLE: "Inauguración de nuestra página web",
  RANGE: "Del 10 al 31 de diciembre o hasta agotar existencias",
  STORAGE_KEY: "pz_promo_inauguracion_visto",
};

export function promoActive(now: number = Date.now()): boolean {
  return PROMO.ACTIVE && now <= PROMO.ENDS_AT;
}

/** Aplica el precio de promoción y deja el precio original como precio anterior. */
export function withPromo<T extends { price: number; oldPrice?: number }>(p: T): T {
  if (!promoActive() || p.price <= PROMO.PRICE) return p;
  return { ...p, price: PROMO.PRICE, oldPrice: p.price };
}
