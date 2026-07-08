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
  <tr :class="{ 'row-editing': isEditing }">
    <td class="product">
      {{ item.product }}
      <br v-if="item.note" />
      <span
        v-if="item.note"
        style="font-size: 0.72rem; color: var(--blue); font-weight: 500"
        >📅 {{ item.note }}</span
      >
      <br />
      <span style="font-size: 0.7rem; color: var(--muted); font-weight: 400">{{
        item.addedAt
      }}</span>
    </td>
    <td style="font-weight: 600">
      {{ item.normal ? formatEuro(item.normal) : "—" }}
    </td>
    <td class="col-carrefour">
      <CarrefourReductionCell :reduc="item.reduc" variant="table" />
    </td>
    <td>
      <span v-if="item.reduc.length" style="font-weight: 700; color: var(--accent)">{{
        formatEuro(item.promoPrice)
      }}</span>
      <span v-else style="color: var(--muted)">—</span>
    </td>
    <td class="col-appli">
      <CashbackCell :cashbacks="item.cashbacks" variant="table" />
    </td>
    <td>
      <span
        v-if="item.cashbackTotal > 0"
        style="font-weight: 700; color: var(--green)"
        >{{ formatEuro(item.cashbackTotal) }}</span
      >
      <span v-else style="color: var(--muted)">—</span>
    </td>
    <td class="price-net">
      <span v-if="item.gainTotal > 0" style="color: #7c3aed; font-weight: 700"
        >0,00 € 🎉</span
      >
      <template v-else>{{ formatEuro(item.netFinal) }}</template>
    </td>
    <td>
      <EconomyCell :item="item" variant="table" />
    </td>
    <td>
      <StatusSelect
        :model-value="item.status"
        @update:model-value="onStatusChange"
      />
    </td>
    <td>
      <div class="row-actions">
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
    </td>
  </tr>
</template>
