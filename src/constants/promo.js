export const PLATFORMS = {
  shopmium: { label: "Shopmium", cls: "p-shopmium" },
  belle: { label: "La Belle Adresse", cls: "p-belle" },
  envie: { label: "Envie de Plus", cls: "p-envie" },
  coupon: { label: "Coupon Network", cls: "p-coupon" },
  fidme: { label: "Fidme Courses", cls: "p-fidme" },
};

export const PROMO_TYPES = {
  none: { label: "—", cls: "" },
  immediate: { label: "Immédiate", cls: "pt-immediate" },
  carte: { label: "Sur carte", cls: "pt-carte" },
};

export const STATUSES = [
  { value: "a-acheter", label: "🛒 À acheter", cls: "s-a-acheter" },
  { value: "demande", label: "🕐 Demande en cours", cls: "s-demande" },
  {
    value: "remboursement",
    label: "💸 Remboursement en cours",
    cls: "s-remboursement",
  },
  { value: "rembourse", label: "✅ Remboursé", cls: "s-rembourse" },
];

export function statusInfo(value) {
  return STATUSES.find((s) => s.value === value) || STATUSES[0];
}
