<script setup>
import { computed } from "vue";
import { usePromoStore } from "../composables/usePromoStore";
import { formatEuro } from "../utils/format";
import CarrefourReductionCell from "./cells/CarrefourReductionCell.vue";
import CashbackCell from "./cells/CashbackCell.vue";
import EconomyCell from "./cells/EconomyCell.vue";
import StatusSelect from "./cells/StatusSelect.vue";

const props = defineProps({
  item: { type: Object, required: true },
});

const store = usePromoStore();

const isEditing = computed(() => store.editingId.value === props.item.id);

function edit() {
  store.startEdit(props.item.id);
}
function remove() {
  if (confirm("Supprimer cet article ?")) {
    store.deleteItem(props.item.id);
  }
}
function onStatusChange(val) {
  store.setStatus(props.item.id, val);
}
</script>

<template>
  <article class="promo-card" :class="{ 'promo-card--editing': isEditing }">
    <div class="card-top">
      <div>
        <h3 class="card-title">{{ item.product }}</h3>
        <div class="card-meta">
          <span v-if="item.note" class="note">📅 {{ item.note }}</span>
          <span>{{ item.addedAt }}</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn-icon" title="Modifier" @click="edit">✏️</button>
        <button
          class="btn-icon"
          title="Supprimer"
          style="color: #c8b8a8"
          @click="remove"
        >
          ✕
        </button>
      </div>
    </div>

    <div class="card-prices">
      <div class="price-block">
        <span class="price-label">Prix initial</span>
        <span class="price-value">{{
          item.normal ? formatEuro(item.normal) : "—"
        }}</span>
      </div>
      <div class="price-block" v-if="item.reduc.length">
        <span class="price-label">Après Carrefour</span>
        <span class="price-value" style="color: var(--accent)">{{
          formatEuro(item.promoPrice)
        }}</span>
      </div>
      <div class="price-block" v-if="item.cashbackTotal > 0">
        <span class="price-label">Total remboursé</span>
        <span class="price-value" style="color: var(--green)">{{
          formatEuro(item.cashbackTotal)
        }}</span>
      </div>
      <div class="price-block net">
        <span class="price-label">Prix net final</span>
        <span class="price-value">
          <span v-if="item.gainTotal > 0" style="color: #7c3aed"
            >0,00 € 🎉</span
          >
          <template v-else>{{ formatEuro(item.netFinal) }}</template>
        </span>
      </div>
    </div>

    <div class="card-details" v-if="item.reduc.length || item.cashbacks.length">
      <div v-if="item.reduc.length">
        <span class="detail-group__label">🏪 Réduction Carrefour</span>
        <CarrefourReductionCell :reduc="item.reduc" variant="table" />
      </div>
      <div v-if="item.cashbacks.length">
        <span class="detail-group__label">📱 Remboursements applis</span>
        <CashbackCell :cashbacks="item.cashbacks" variant="table" />
      </div>
    </div>

    <div class="card-footer">
      <div class="card-footer__econ">
        <EconomyCell :item="item" variant="table" />
      </div>
      <StatusSelect
        :model-value="item.status"
        @update:model-value="onStatusChange"
      />
    </div>
  </article>
</template>
