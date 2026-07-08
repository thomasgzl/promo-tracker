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
  saving: "#b87b10",
  ok: "#2d7a4f",
  error: "#c84b2f",
};
</script>

<template>
  <header>
    <div>
      <h1>Promo<span>Tracker</span></h1>
      <div style="font-size: 0.78rem; color: #b0a898; margin-top: 4px">
        Carrefour Annecy · Remboursements
      </div>
    </div>
    <div class="sub">
      <span
        :style="{ color: COLORS[props.syncStatus], fontWeight: 600 }"
      >{{ MESSAGES[props.syncStatus] }}</span>
    </div>
  </header>
</template>
