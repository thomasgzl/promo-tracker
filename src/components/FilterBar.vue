<script setup>
defineProps({
  filter: { type: String, required: true },
});
const emit = defineEmits(["update:filter"]);

const FILTERS = [
  { value: "all", label: "Tous" },
  { value: "a-acheter", label: "🛒 À acheter" },
  { value: "demande", label: "🕐 Demande en cours" },
  { value: "remboursement", label: "💸 Remboursement en cours" },
];
</script>

<template>
  <div class="filters">
    <span class="filter-label">Filtrer :</span>
    <button
      v-for="f in FILTERS"
      :key="f.value"
      class="filter-btn"
      :class="{ active: filter === f.value }"
      @click="emit('update:filter', f.value)"
    >
      {{ f.label }}
    </button>
  </div>
</template>
