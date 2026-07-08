<script setup>
import ArchiveCard from "./ArchiveCard.vue";

defineProps({
  items: { type: Array, required: true },
});
</script>

<template>
  <div
    style="margin-bottom: 14px; font-size: 0.82rem; color: var(--muted)"
  >
    📦 Articles remboursés — archivés pour ta trace. Tu peux les supprimer ou
    les remettre en cours.
  </div>
  <div v-if="!items.length" class="empty">
    <div class="empty-icon">✅</div>
    <p>Aucun article remboursé pour l'instant.</p>
  </div>
  <TransitionGroup v-else tag="div" name="card-list" class="promo-list">
    <ArchiveCard v-for="item in items" :key="item.id" :item="item" />
  </TransitionGroup>
</template>
