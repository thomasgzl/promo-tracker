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
  <tr>
    <td class="product" style="font-weight: 500">
      {{ item.product }}
      <br v-if="item.note" />
      <span v-if="item.note" style="font-size: 0.72rem; color: var(--blue)"
        >📅 {{ item.note }}</span
      >
      <br />
      <span style="font-size: 0.7rem; color: var(--muted)">{{
        item.addedAt
      }}</span>
    </td>
    <td style="font-weight: 600">
      {{ item.normal ? formatEuro(item.normal) : "—" }}
    </td>
    <td class="col-carrefour">
      <CarrefourReductionCell :reduc="item.reduc" variant="archive" />
    </td>
    <td class="col-appli">
      <CashbackCell :cashbacks="item.cashbacks" variant="archive" />
    </td>
    <td style="font-weight: 700; color: var(--green)">
      <span v-if="item.gainTotal > 0" style="color: #7c3aed">0,00 € 🎉</span>
      <template v-else>{{ formatEuro(item.netFinal) }}</template>
    </td>
    <td>
      <EconomyCell :item="item" variant="archive" />
    </td>
    <td style="font-size: 0.78rem; color: var(--muted)">{{ item.addedAt }}</td>
    <td>
      <div class="row-actions">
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
    </td>
  </tr>
</template>
