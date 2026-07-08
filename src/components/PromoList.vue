<script setup>
import PromoCard from "./PromoCard.vue";

defineProps({
  items: { type: Array, required: true },
  filter: { type: String, required: true },
});
</script>

<template>
  <div v-if="!items.length" class="empty">
    <div class="empty-icon">🛍️</div>
    <p v-if="filter === 'all'">
      Aucun article pour l'instant.<br />Ajoute ta première promo ci-dessus !
    </p>
    <p v-else>Aucun article dans cette catégorie.</p>
  </div>
  <TransitionGroup v-else tag="div" name="card-list" class="promo-list">
    <PromoCard v-for="item in items" :key="item.id" :item="item" />
  </TransitionGroup>
</template>
