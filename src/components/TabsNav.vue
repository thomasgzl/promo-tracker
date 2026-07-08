<script setup>
defineProps({
  tab: { type: String, required: true },
  activeCount: { type: Number, required: true },
  archiveCount: { type: Number, required: true },
});
const emit = defineEmits(["update:tab"]);
</script>

<template>
  <div class="tabs" :class="{ 'tabs--archive': tab === 'archive' }">
    <button
      class="tab-btn"
      :class="{ active: tab === 'active' }"
      @click="emit('update:tab', 'active')"
    >
      🛒 En cours <span class="tab-count">{{ activeCount }}</span>
    </button>
    <button
      class="tab-btn"
      :class="{ active: tab === 'archive' }"
      @click="emit('update:tab', 'archive')"
    >
      ✅ Remboursés <span class="tab-count">{{ archiveCount }}</span>
    </button>
  </div>
</template>
