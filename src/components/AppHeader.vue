<script setup>
const props = defineProps({
  syncStatus: { type: String, required: true },
});

const MESSAGES = {
  loading: "🔄 Chargement…",
  saving: "💾 Sauvegarde…",
  ok: "☁️ Synchronisé",
  error: "⚠️ Hors ligne (local)",
};
const COLORS = {
  loading: "#b0a898",
  saving: "#e79b1e",
  ok: "#4ade95",
  error: "#e8836a",
};
</script>

<template>
  <header>
    <div>
      <h1>Promo<span>Tracker</span></h1>
      <div class="tagline">Carrefour Annecy · Remboursements</div>
    </div>
    <div class="sub">
      <span
        :style="{ color: COLORS[props.syncStatus], fontWeight: 600 }"
      >{{ MESSAGES[props.syncStatus] }}</span>
    </div>
  </header>
</template>
