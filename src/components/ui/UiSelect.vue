<script setup lang="ts">
import { computed } from 'vue';

export interface UiSelectOption {
  value: string;
  label: string;
}

let counter = 0;

const props = withDefaults(
  defineProps<{
    modelValue: string;
    label?: string;
    options: UiSelectOption[];
    id?: string;
    error?: string;
    disabled?: boolean;
  }>(),
  { disabled: false },
);

const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>();

const autoId = `ui-select-${++counter}`;
const selectId = computed(() => props.id ?? autoId);

function onChange(event: Event): void {
  emit('update:modelValue', (event.target as HTMLSelectElement).value);
}
</script>

<template>
  <div class="ui-field">
    <label v-if="label" :for="selectId" class="ui-field__label">{{ label }}</label>
    <select
      :id="selectId"
      class="ui-field__control"
      :class="{ 'ui-field__control--error': !!error }"
      :value="modelValue"
      :disabled="disabled"
      :aria-invalid="error ? 'true' : undefined"
      @change="onChange"
    >
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <small v-if="error" class="ui-field__error" role="alert">{{ error }}</small>
  </div>
</template>

<style scoped>
.ui-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.ui-field__label {
  font-size: var(--text-sm);
  font-weight: 600;
}

.ui-field__control {
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
}

.ui-field__control:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.ui-field__control--error {
  border-color: var(--color-danger);
}

.ui-field__error {
  color: var(--color-danger);
  font-size: var(--text-xs);
}
</style>