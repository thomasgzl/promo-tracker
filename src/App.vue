<script setup>
import { computed, onMounted } from "vue";
import { usePromoStore } from "./composables/usePromoStore";
import AppHeader from "./components/AppHeader.vue";
import StatsBar from "./components/StatsBar.vue";
import ProductForm from "./components/ProductForm.vue";
import TabsNav from "./components/TabsNav.vue";
import FilterBar from "./components/FilterBar.vue";
import PromoList from "./components/PromoList.vue";
import ArchiveList from "./components/ArchiveList.vue";

const store = usePromoStore();

onMounted(() => {
  store.init();
});

const lastUpdateText = computed(() => {
  const d = store.lastUpdate.value;
  if (!d) return "";
  return (
    "Dernière sauvegarde : " +
    d.toLocaleDateString("fr-FR") +
    " à " +
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  );
});
</script>

<template>
  <AppHeader :sync-status="store.syncStatus.value" />
  <StatsBar :stats="store.stats.value" />

  <div class="main">
    <ProductForm />

    <TabsNav
      :tab="store.tab.value"
      :active-count="store.activeItems.value.length"
      :archive-count="store.archiveItems.value.length"
      @update:tab="store.setTab"
    />

    <Transition name="fade" mode="out-in">
      <div v-if="store.tab.value === 'active'" key="active">
        <FilterBar
          :filter="store.filter.value"
          @update:filter="store.setFilter"
        />
        <PromoList
          :items="store.filteredActiveItems.value"
          :filter="store.filter.value"
        />
      </div>
      <div v-else key="archive">
        <ArchiveList :items="store.archiveItems.value" />
      </div>
    </Transition>

    <div class="save-note">{{ lastUpdateText }}</div>
  </div>
</template>
