<script setup>
import { PLATFORMS } from "../../constants/promo";
import { formatEuro } from "../../utils/format";

defineProps({
  cashbacks: { type: Array, required: true },
  variant: { type: String, default: "table" }, // "table" | "archive"
});
</script>

<template>
  <span v-if="!cashbacks.length" style="color: var(--muted)">—</span>
  <template v-else-if="variant === 'archive'">
    <template v-for="(a, i) in cashbacks" :key="i">
      <br v-if="i > 0" />
      <span class="platform-badge" :class="PLATFORMS[a.platform].cls">{{
        PLATFORMS[a.platform].label
      }}</span>
      {{ a.unit === "pct" ? a.val + "% = " + formatEuro(a.amount) : formatEuro(a.amount) }}
    </template>
  </template>
  <template v-else>
    <div v-for="(a, i) in cashbacks" :key="i" style="margin-bottom: 3px">
      <span class="platform-badge" :class="PLATFORMS[a.platform].cls">{{
        PLATFORMS[a.platform].label
      }}</span>
      <span style="font-size: 0.82rem; color: var(--blue)">
        <template v-if="a.unit === 'pct'"
          >{{ a.val }}% prix fort = <strong>{{ formatEuro(a.amount) }}</strong></template
        >
        <strong v-else>{{ formatEuro(a.amount) }}</strong>
      </span>
    </div>
  </template>
</template>
