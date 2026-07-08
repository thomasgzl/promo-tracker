<script setup>
import { ref, computed, watch, nextTick } from "vue";
import { usePromoStore } from "../composables/usePromoStore";
import ProductAutocomplete from "./form/ProductAutocomplete.vue";
import CarrefourRows from "./form/CarrefourRows.vue";
import AppliRows from "./form/AppliRows.vue";

const store = usePromoStore();

const product = ref("");
const normal = ref("");
const note = ref("");
const productAutocompleteRef = ref(null);
const noteInputRef = ref(null);
const carrefourRowsRef = ref(null);
const appliRowsRef = ref(null);
const addSectionRef = ref(null);

const isEditing = computed(() => store.editingId.value !== null);

watch(
  () => store.editingItem.value,
  (item) => {
    if (item) {
      product.value = item.product || "";
      normal.value = item.normal || "";
      note.value = item.note || "";
      carrefourRowsRef.value?.setRows(item.carrefourReduc || []);
      appliRowsRef.value?.setRows(item.applis || []);
      addSectionRef.value?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      product.value = "";
      normal.value = "";
      note.value = "";
      carrefourRowsRef.value?.reset();
      appliRowsRef.value?.reset();
    }
  },
);

function onAutocompleteSelect({ normal: n }) {
  if (n && !normal.value) normal.value = n;
  nextTick(() => noteInputRef.value?.focus());
}

function submitForm() {
  const payload = {
    product: product.value.trim(),
    normal: parseFloat(normal.value) || 0,
    note: note.value.trim(),
    carrefourReduc: carrefourRowsRef.value.getRows(),
    applis: appliRowsRef.value.getRows(),
  };
  if (!payload.product) {
    productAutocompleteRef.value?.focus();
    return;
  }
  if (isEditing.value) {
    store.updateItem(store.editingId.value, payload);
  } else {
    store.addItem(payload);
    product.value = "";
    normal.value = "";
    note.value = "";
    carrefourRowsRef.value.reset();
    appliRowsRef.value.reset();
  }
}

function cancelEdit() {
  store.cancelEdit();
}
</script>

<template>
  <div class="add-section" :class="{ editing: isEditing }" ref="addSectionRef">
    <h2>{{ isEditing ? "✏️ Modifier l'article" : "➕ Ajouter un article" }}</h2>
    <p class="form-subtitle">
      Les % de remboursement appli se calculent sur le
      <strong>prix initial</strong>. Tu peux cumuler plusieurs réductions
      Carrefour (% <strong>ou</strong> € chacune).
    </p>
    <div class="form-row">
      <div class="form-block">
        <span class="block-label base">📦 Article</span>
        <div class="block-inner">
          <ProductAutocomplete
            ref="productAutocompleteRef"
            v-model="product"
            :items="store.items.value"
            @select="onAutocompleteSelect"
            @submit="submitForm"
          />
          <div class="form-group" style="width: 100px">
            <label>Prix initial (€)</label>
            <div class="input-with-unit">
              <input
                type="number"
                v-model="normal"
                placeholder="3.50"
                step="0.01"
                min="0"
              />
              <span class="input-unit">€</span>
            </div>
          </div>
          <div class="form-group" style="min-width: 180px">
            <label>Note / Période</label>
            <input
              ref="noteInputRef"
              type="text"
              v-model="note"
              placeholder="Ex: promo du 01/04 au 15/04"
              @keydown.enter="submitForm"
            />
          </div>
        </div>
      </div>

      <div class="form-block">
        <span class="block-label carrefour">🏪 Réduction Carrefour</span>
        <div
          class="block-inner carrefour"
          style="flex-direction: column; align-items: flex-start"
        >
          <CarrefourRows ref="carrefourRowsRef" />
        </div>
      </div>

      <div class="form-block">
        <span class="block-label appli">📱 Remboursements applis</span>
        <div
          class="block-inner appli"
          style="flex-direction: column; align-items: flex-start"
        >
          <AppliRows ref="appliRowsRef" />
        </div>
      </div>

      <div class="form-actions">
        <button
          class="btn-submit"
          :class="{ 'mode-edit': isEditing }"
          @click="submitForm"
        >
          {{ isEditing ? "Enregistrer ✓" : "Ajouter ✓" }}
        </button>
        <button
          v-if="isEditing"
          class="btn-cancel"
          @click="cancelEdit"
        >
          Annuler
        </button>
      </div>
    </div>
  </div>
</template>
