<script setup lang="ts">
import { computed, useSlots } from 'vue';

let counter = 0;

const props = withDefaults(
  defineProps<{
    modelValue: string | number;
    label?: string;
    type?: string;
    id?: string;
    error?: string;
    hint?: string;
    autocomplete?: string;
    placeholder?: string;
    disabled?: boolean;
    min?: number | string;
    step?: number | string;
    required?: boolean;
  }>(),
  {
    type: 'text',
    disabled: false,
    required: false,
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const autoId = `ui-input-${++counter}`;
const inputId = computed(() => props.id ?? autoId);
const describedBy = computed(() => {
  const ids: string[] = [];
  if (props.error) ids.push(`${inputId.value}-error`);
  if (props.hint) ids.push(`${inputId.value}-hint`);
  return ids.length ? ids.join(' ') : undefined;
});

const slots = useSlots();

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  const raw = target.value;
  emit('update:modelValue', props.type === 'number' ? Number(raw) : raw);
}
</script>

<template>
  <div class="ui-field">
    <label v-if="label" :for="inputId" class="ui-field__label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>
    <input
      :id="inputId"
      class="ui-field__control"
      :class="{ 'ui-field__control--error': !!error }"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :disabled="disabled"
      :min="min"
      :step="step"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @input="onInput"
    />
    <small v-if="hint && !error" :id="`${inputId}-hint`" class="ui-field__hint">
      {{ hint }}
    </small>
    <small v-if="error" :id="`${inputId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </small>
    <slot />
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
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.ui-field__control:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.ui-field__control:disabled {
  background: #f1f5f9;
  cursor: not-allowed;
}

.ui-field__control--error {
  border-color: var(--color-danger);
}

.ui-field__hint {
  color: var(--color-muted);
  font-size: var(--text-xs);
}

.ui-field__error {
  color: var(--color-danger);
  font-size: var(--text-xs);
}
</style>