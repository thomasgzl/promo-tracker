<script setup>
import { formatEuro } from "../utils/format";

const props = defineProps({
  stats: { type: Object, required: true },
});
</script>

<template>
  <div class="stats-bar">
    <div class="stat">
      <div class="stat-val">{{ stats.total }}</div>
      <div class="stat-label">Articles</div>
    </div>
    <div class="stat">
      <div class="stat-val">{{ formatEuro(stats.depense) }}</div>
      <div class="stat-label">Dépensé (après promo)</div>
    </div>
    <div class="stat">
      <div class="stat-val green">{{ formatEuro(stats.rembourse) }}</div>
      <div class="stat-label">Remboursé (reçu)</div>
    </div>
    <div class="stat">
      <div class="stat-val blue">{{ formatEuro(stats.enCours) }}</div>
      <div class="stat-label">En attente remb.</div>
    </div>
    <div class="stat">
      <div class="stat-val" style="color: var(--accent2)">
        {{ formatEuro(stats.net) }}
      </div>
      <div class="stat-label">Économies totales</div>
    </div>
    <div class="stat">
      <div class="stat-val" style="color: var(--accent)">
        {{ stats.avgPct > 0 ? "-" + stats.avgPct + "%" : "—" }}
      </div>
      <div class="stat-label">Réduction moyenne</div>
    </div>
  </div>
</template>
