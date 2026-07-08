<script setup>
import { ref } from "vue";
import { PLATFORMS } from "../../constants/promo";

const platformOptions = Object.entries(PLATFORMS).map(([value, p]) => ({
  value,
  label: p.label,
}));

let nextKey = 0;
function blankRow() {
  return { key: nextKey++, platform: "", unit: "eur", val: null };
}

const rows = ref([blankRow()]);

function addRow() {
  rows.value.push(blankRow());
}
function removeRow(key) {
  rows.value = rows.value.filter((r) => r.key !== key);
}
function setUnit(row, unit) {
  row.unit = unit;
}

function reset() {
  rows.value = [blankRow()];
}

function setRows(applis) {
  if (!applis || !applis.length) {
    reset();
    return;
  }
  rows.value = applis.map((a) => ({
    key: nextKey++,
    platform: a.platform,
    unit: a.unit === "pct" ? "pct" : "eur",
    val: a.val,
  }));
}

function getRows() {
  return rows.value
    .filter((r) => r.platform && r.val > 0)
    .map((r) => ({ platform: r.platform, val: r.val, unit: r.unit }));
}

defineExpose({ reset, setRows, getRows });
</script>

<template>
  <div class="appli-rows">
    <div v-for="(row, i) in rows" :key="row.key" class="appli-row">
      <span class="appli-row-num">{{ i + 1 }}.</span>
      <div class="form-group" style="width: 148px">
        <select v-model="row.platform" style="height: 36px">
          <option value="">— Choisir —</option>
          <option v-for="o in platformOptions" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </div>
      <div class="form-group" style="width: 76px">
        <div class="input-with-unit">
          <input
            type="number"
            v-model.number="row.val"
            :placeholder="row.unit === 'eur' ? '1.00' : '40'"
            :step="row.unit === 'eur' ? '0.01' : '0.1'"
            min="0"
            style="height: 36px"
          />
          <span class="input-unit">{{ row.unit === "eur" ? "€" : "%" }}</span>
        </div>
      </div>
      <div class="toggle-unit" style="width: 60px; height: 36px">
        <button
          type="button"
          :class="{ active: row.unit === 'eur' }"
          @click="setUnit(row, 'eur')"
        >
          €
        </button>
        <button
          type="button"
          :class="{ active: row.unit === 'pct' }"
          @click="setUnit(row, 'pct')"
        >
          %
        </button>
      </div>
      <button
        v-if="i > 0"
        type="button"
        class="btn-remove-appli"
        @click="removeRow(row.key)"
      >
        ✕
      </button>
    </div>
  </div>
  <button type="button" class="btn-add-appli" @click="addRow">
    + Ajouter une appli
  </button>
</template>
