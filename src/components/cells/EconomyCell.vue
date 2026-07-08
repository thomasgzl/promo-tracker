<script setup>
import { computed } from "vue";
import { formatEuro } from "../../utils/format";

const props = defineProps({
  item: { type: Object, required: true }, // enriched item (econEur, econPct, gainTotal, normal)
  variant: { type: String, default: "table" }, // "table" | "archive"
});

// Couleurs pour la variante "table" : violet si bénéfice, sinon un dégradé
// vert/orange/gris selon le % économisé.
const tableColors = computed(() => {
  if (props.item.gainTotal > 0) return { ec: "#7c3aed", eb: "#f0e6fd" };
  if (props.item.econPct >= 30) return { ec: "var(--green)", eb: "#e6fdf0" };
  if (props.item.econPct >= 15) return { ec: "#b87b10", eb: "#fdf5e6" };
  return { ec: "var(--muted)", eb: "#f0ede8" };
});

const tableAmount = computed(() =>
  props.item.normal > 0 ? props.item.econEur : 0,
);
const tableVisible = computed(
  () => tableAmount.value > 0 || props.item.gainTotal > 0,
);
</script>

<template>
  <template v-if="variant === 'archive'">
    <span style="font-weight: 700; color: var(--green)">{{
      formatEuro(item.econEur)
    }}</span
    ><br />
    <span
      v-if="item.gainTotal > 0"
      class="badge-gain"
      style="background: #f0e6fd; color: #7c3aed"
      >+{{ formatEuro(item.gainTotal) }} 🎉</span
    >
    <span
      v-else
      class="badge-gain"
      style="background: #e6fdf0; color: var(--green)"
      >-{{ item.econPct }}%</span
    >
  </template>
  <template v-else>
    <span v-if="!tableVisible" style="color: var(--muted)">—</span>
    <template v-else>
      <span :style="{ fontWeight: 700, color: tableColors.ec }">{{
        formatEuro(tableAmount)
      }}</span
      ><br />
      <template v-if="item.gainTotal > 0">
        <span
          class="badge-gain"
          :style="{ background: tableColors.eb, color: tableColors.ec }"
          >{{ item.econPct }}% remboursé</span
        >
        <span
          class="badge-gain"
          style="background: #e6fdf0; color: var(--green); margin-left: 2px"
          >🎉 bénéfice +{{ formatEuro(item.gainTotal) }}</span
        >
      </template>
      <span
        v-else
        class="badge-gain"
        :style="{ background: tableColors.eb, color: tableColors.ec }"
        >-{{ item.econPct }}%</span
      >
    </template>
  </template>
</template>
