<script setup>
import { ref, computed } from "vue";
import { formatEuro } from "../../utils/format";

const props = defineProps({
  modelValue: { type: String, required: true },
  items: { type: Array, required: true },
});
const emit = defineEmits(["update:modelValue", "select", "submit"]);

const open = ref(false);
const activeIndex = ref(-1);
const inputEl = ref(null);

defineExpose({ focus: () => inputEl.value?.focus() });

const suggestions = computed(() => {
  const q = props.modelValue.trim().toLowerCase();
  if (!q) return [];
  const seen = new Set();
  const prefixMatches = [];
  const containsMatches = [];
  for (const item of props.items) {
    if (!item.product) continue;
    const name = item.product;
    const lower = name.toLowerCase();
    if (seen.has(lower)) continue;
    const idx = lower.indexOf(q);
    if (idx === 0) {
      seen.add(lower);
      prefixMatches.push({ name, normal: item.normal });
    } else if (idx > 0) {
      seen.add(lower);
      containsMatches.push({ name, normal: item.normal });
    }
  }
  return [...prefixMatches, ...containsMatches].slice(0, 8);
});

function onInput(e) {
  activeIndex.value = -1;
  emit("update:modelValue", e.target.value);
  open.value = true;
}

function select(name) {
  const match = props.items
    .filter((i) => i.product === name)
    .sort((a, b) => b.id - a.id)[0];
  emit("update:modelValue", name);
  emit("select", { name, normal: match ? match.normal : null });
  open.value = false;
  activeIndex.value = -1;
}

function onKeydown(e) {
  if (open.value && suggestions.value.length) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex.value = Math.min(
        activeIndex.value + 1,
        suggestions.value.length - 1,
      );
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex.value = Math.max(activeIndex.value - 1, 0);
      return;
    }
    if (e.key === "Enter" && activeIndex.value >= 0) {
      e.preventDefault();
      select(suggestions.value[activeIndex.value].name);
      return;
    }
    if (e.key === "Escape") {
      open.value = false;
      activeIndex.value = -1;
      return;
    }
  }
  if (e.key === "Enter") {
    emit("submit");
  }
}

function onBlur() {
  // Laisse le mousedown de la suggestion se déclencher avant de fermer.
  setTimeout(() => {
    open.value = false;
  }, 150);
}
</script>

<template>
  <div class="form-group autocomplete-wrap" style="min-width: 175px">
    <label>Nom du produit</label>
    <input
      ref="inputEl"
      type="text"
      :value="modelValue"
      placeholder="Ex: Yaourts Danone x8"
      autocomplete="off"
      @input="onInput"
      @keydown="onKeydown"
      @focus="open = true"
      @blur="onBlur"
    />
    <div class="autocomplete-list" :class="{ open: open && suggestions.length }">
      <div
        v-for="(s, i) in suggestions"
        :key="s.name"
        class="autocomplete-item"
        :class="{ selected: i === activeIndex }"
        @mousedown="select(s.name)"
      >
        <span class="autocomplete-item-name">{{ s.name }}</span>
        <span v-if="s.normal" class="autocomplete-item-price">{{
          formatEuro(s.normal)
        }}</span>
      </div>
    </div>
  </div>
</template>
