<script setup>
import { ref } from "vue";

const TYPE_OPTIONS = [
  { value: "none", label: "— Type —" },
  { value: "immediate", label: "Immédiate (rayon)" },
  { value: "carte", label: "Sur carte" },
];

let nextKey = 0;
function blankRow() {
  return { key: nextKey++, type: "none", unit: "pct", val: null };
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

function setRows(reduc) {
  if (!reduc || !reduc.length) {
    reset();
    return;
  }
  rows.value = reduc.map((r) => {
    const isPct = r.valPct > 0 || r.valEur === 0;
    return {
      key: nextKey++,
      type: r.type || "none",
      unit: isPct ? "pct" : "eur",
      val: isPct ? r.valPct || null : r.valEur || null,
    };
  });
}

function getRows() {
  return rows.value
    .filter((r) => r.type !== "none" && r.val > 0)
    .map((r) => ({
      type: r.type,
      valPct: r.unit === "pct" ? r.val : 0,
      valEur: r.unit === "eur" ? r.val : 0,
    }));
}

defineExpose({ reset, setRows, getRows });
</script>

<template>
  <div class="appli-rows">
    <div v-for="(row, i) in rows" :key="row.key" class="appli-row">
      <span class="appli-row-num">{{ i + 1 }}.</span>
      <div class="form-group" style="width: 148px">
        <select v-model="row.type" style="height: 36px">
          <option v-for="o in TYPE_OPTIONS" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </div>
      <div class="form-group" style="width: 76px">
        <div class="input-with-unit">
          <input
            type="number"
            v-model.number="row.val"
            :placeholder="row.unit === 'eur' ? '0.70' : '20'"
            :step="row.unit === 'eur' ? '0.01' : '1'"
            min="0"
            style="height: 36px"
          />
          <span class="input-unit">{{ row.unit === "eur" ? "€" : "%" }}</span>
        </div>
      </div>
      <div class="toggle-unit carrefour-toggle" style="width: 60px; height: 36px">
        <button
          type="button"
          :class="{ active: row.unit === 'pct' }"
          @click="setUnit(row, 'pct')"
        >
          %
        </button>
        <button
          type="button"
          :class="{ active: row.unit === 'eur' }"
          @click="setUnit(row, 'eur')"
        >
          €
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
  <button type="button" class="btn-add-appli carrefour" @click="addRow">
    + Ajouter une réduction
  </button>
</template>
