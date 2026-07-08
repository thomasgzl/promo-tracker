// Résout la réduction Carrefour d'un item, avec repli sur l'ancien format
// (promoType / promoValPct / promoValEur) pour les données historiques.
export function carrefourReduction(item) {
  if (item.carrefourReduc && item.carrefourReduc.length) {
    return item.carrefourReduc;
  }
  if (item.promoType && item.promoType !== "none") {
    return [
      {
        type: item.promoType,
        valPct: item.promoValPct || 0,
        valEur: item.promoValEur || 0,
      },
    ];
  }
  return [];
}

// Prix après réduction(s) Carrefour. Peut être négatif si un bon € dépasse
// le prix déjà réduit en % (= bénéfice Carrefour).
export function calcPromoPrice(item) {
  if (!item.normal) return 0;
  const reduc = carrefourReduction(item);
  if (!reduc.length) return item.normal;

  const totalPct = reduc.reduce((s, r) => s + (r.valPct || 0), 0);
  let p = item.normal;
  if (totalPct > 0) p = Math.round(p * (1 - totalPct / 100) * 100) / 100;

  const totalEur = reduc.reduce((s, r) => s + (r.valEur || 0), 0);
  if (totalEur > 0) p = Math.round((p - totalEur) * 100) / 100;

  return p;
}

// Détail des remboursements applis avec leur montant calculé (sur le prix initial).
export function calcCashbacks(item) {
  return (item.applis || []).map((a) => {
    const base = item.normal || 0;
    const amount =
      a.unit === "pct" ? Math.round(((base * a.val) / 100) * 100) / 100 : a.val;
    return { ...a, amount };
  });
}

// Calcule toutes les valeurs dérivées d'un item (prix promo, cashback,
// prix net final, bénéfices) sans muter l'item d'origine.
export function deriveItemCalc(item) {
  const rawPromoPrice = calcPromoPrice(item);
  const promoPrice = Math.max(0, rawPromoPrice);
  const gainCarrefour =
    rawPromoPrice < 0 ? Math.round(-rawPromoPrice * 100) / 100 : 0;

  const cashbacks = calcCashbacks(item);
  const cashbackTotal = cashbacks.reduce((s, a) => s + a.amount, 0);

  const rawNet = promoPrice - cashbackTotal;
  const netFinal = Math.max(0, rawNet);
  const gainAppli = rawNet < 0 ? Math.round(-rawNet * 100) / 100 : 0;
  const gainTotal = Math.round((gainCarrefour + gainAppli) * 100) / 100;

  const econEur = Math.round((item.normal - netFinal + gainTotal) * 100) / 100;
  const econPct =
    item.normal > 0 ? Math.round((econEur / item.normal) * 100) : 0;

  return {
    reduc: carrefourReduction(item),
    promoPrice,
    gainCarrefour,
    cashbacks,
    cashbackTotal,
    netFinal,
    gainAppli,
    gainTotal,
    econEur,
    econPct,
  };
}

export function enrichItem(item) {
  return { ...item, ...deriveItemCalc(item) };
}
