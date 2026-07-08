<script setup>
import { computed } from "vue";
import { STATUSES, statusInfo } from "../../constants/promo";

const props = defineProps({
  modelValue: { type: String, required: true },
});
const emit = defineEmits(["update:modelValue"]);

const cls = computed(() => statusInfo(props.modelValue).cls);
</script>

<template>
  <select
    class="status-select"
    :class="cls"
    :value="modelValue"
    @change="emit('update:modelValue', $event.target.value)"
  >
    <option v-for="s in STATUSES" :key="s.value" :value="s.value">
      {{ s.label }}
    </option>
  </select>
</template>
