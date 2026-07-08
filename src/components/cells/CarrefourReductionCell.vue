<script setup>
import { PROMO_TYPES } from "../../constants/promo";
import { formatEuro } from "../../utils/format";

const props = defineProps({
  reduc: { type: Array, required: true },
  variant: { type: String, default: "table" }, // "table" | "archive"
});

function typeInfo(type) {
  return PROMO_TYPES[type] || PROMO_TYPES.none;
}
function parts(r) {
  const p = [];
  if (r.valPct > 0) p.push("-" + r.valPct + "%");
  if (r.valEur > 0) p.push("-" + formatEuro(r.valEur));
  return p;
}
</script>

<template>
  <span v-if="!reduc.length" style="color: var(--muted)">—</span>
  <template v-else-if="variant === 'archive'">
    <template v-for="(r, i) in reduc" :key="i">
      <span v-if="i > 0"> + </span>
      <span class="promo-type" :class="typeInfo(r.type).cls">{{
        typeInfo(r.type).label
      }}</span>
      <span v-if="parts(r).length"> {{ parts(r).join(" + ") }}</span>
    </template>
  </template>
  <template v-else>
    <div v-for="(r, i) in reduc" :key="i" style="margin-bottom: 2px">
      <span class="promo-type" :class="typeInfo(r.type).cls">{{
        typeInfo(r.type).label
      }}</span>
      <span
        v-if="parts(r).length"
        style="font-size: 0.82rem; font-weight: 600; color: var(--accent)"
      >
        {{ parts(r).join(" + ") }}</span
      >
    </div>
  </template>
</template>
