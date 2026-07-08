<script setup>
import { usePromoStore } from "../composables/usePromoStore";
import { formatEuro } from "../utils/format";
import CarrefourReductionCell from "./cells/CarrefourReductionCell.vue";
import CashbackCell from "./cells/CashbackCell.vue";
import EconomyCell from "./cells/EconomyCell.vue";

const props = defineProps({
  item: { type: Object, required: true },
});

const store = usePromoStore();

function unarchive() {
  store.unarchive(props.item.id);
}
function remove() {
  if (confirm("Supprimer cet article ?")) {
    store.deleteItem(props.item.id);
  }
}
</script>

<template>
  <article class="promo-card promo-card--archived">
    <div class="card-top">
      <div>
        <h3 class="card-title">{{ item.product }}</h3>
        <div class="card-meta">
          <span v-if="item.note" class="note">📅 {{ item.note }}</span>
          <span>Remboursé le {{ item.addedAt }}</span>
        </div>
      </div>
      <div class="card-actions">
        <button
          class="btn-icon"
          title="Remettre en cours"
          style="color: var(--accent2)"
          @click="unarchive"
        >
          ↩️
        </button>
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
      <div class="price-block net">
        <span class="price-label">Prix net final</span>
        <span class="price-value" style="color: var(--green)">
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
        <CarrefourReductionCell :reduc="item.reduc" variant="archive" />
      </div>
      <div v-if="item.cashbacks.length">
        <span class="detail-group__label">📱 Remboursements applis</span>
        <CashbackCell :cashbacks="item.cashbacks" variant="archive" />
      </div>
    </div>

    <div class="card-footer">
      <div class="card-footer__econ">
        <EconomyCell :item="item" variant="archive" />
      </div>
    </div>
  </article>
</template>
