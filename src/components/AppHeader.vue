<script setup>
import { useTheme } from "../composables/useTheme";

const props = defineProps({
  syncStatus: { type: String, required: true },
});

const { theme, toggleTheme } = useTheme();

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
      <button
        class="theme-toggle"
        type="button"
        :title="theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'"
        :aria-label="theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'"
        @click="toggleTheme"
      >
        <Transition name="theme-icon" mode="out-in">
          <span :key="theme">{{ theme === "dark" ? "☀️" : "🌙" }}</span>
        </Transition>
      </button>
    </div>
  </header>
</template>
